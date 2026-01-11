import { useState, useCallback } from 'react';
import { UseCase, PCBuild, Component, CPU, GPU, Motherboard, RAM, Storage, PSU, Case, Cooler } from '../types';
import { useHardware } from '../context/HardwareContext';

interface BuildResult {
    success: boolean;
    build: PCBuild | null;
    error?: string;
    status?: 'OPTIMAL' | 'BALANCED' | 'OVERKILL' | 'BOTTLENECK';
}

export const usePCBuilder = () => {
    const [buildResult, setBuildResult] = useState<BuildResult | null>(null);
    const contextData = useHardware();

    const generateBuild = useCallback((
        budget: number,
        useCase: UseCase,
        overrides: Partial<PCBuild> = {},
        exclusions: Set<string> = new Set()
    ) => {
        const { cpus, gpus } = contextData;
        let bestBuild: PCBuild | null = null;

        // Sort components by price High -> Low for Greedy algorithms
        const sortedGPUs = [...gpus].sort((a, b) => b.price - a.price);
        const sortedCPUs = [...cpus].sort((a, b) => b.price - a.price);
        const sortedCPUsAsc = [...cpus].sort((a, b) => a.price - b.price);
        const sortedGPUsAsc = [...gpus].sort((a, b) => a.price - b.price);

        // --- STRATEGY 1: GAMING (Priority: GPU) ---
        if (useCase === UseCase.GAMING) {
            // Try every GPU from most expensive to cheapest that fits roughly 65% of budget
            // We allow the CPU to be slightly weaker to fit a better GPU
            for (const gpu of sortedGPUs) {
                if (gpu.price > budget * 0.7) continue;

                // Find best CPU that fits remaining budget AND is compatible
                // Rule: CPU shouldn't be TOO cheap (bottleneck), but can be ~20% of GPU price
                const possibleCPUs = sortedCPUs.filter(cpu => {
                    const ratio = cpu.price / gpu.price;
                    if (gpu.price > 40000) return ratio > 0.15; // High end GPU needs at least OK CPU
                    return ratio > 0.2; // Standard ratio
                });

                for (const cpu of possibleCPUs) {
                    const build = attemptToFillBuild(budget, cpu, gpu, useCase, contextData, overrides, exclusions);
                    if (build) {
                        bestBuild = build;
                        break;
                    }
                }
                if (bestBuild) break;
            }
        }

        // --- STRATEGY 2: WORKSTATION (Priority: CPU) ---
        else if (useCase === UseCase.WORKSTATION) {
            // Try every CPU from expensive to cheap
            for (const cpu of sortedCPUs) {
                if (cpu.price > budget * 0.7) continue;

                // Start with the cheapest GPU just to get video out/basic accel
                // We will upgrade it later in optimizeBuild if budget remains
                let startingGPU = sortedGPUsAsc[0];

                // If budget is huge, start with a better GPU immediately
                if (budget > 100000) startingGPU = sortedGPUsAsc.find(g => g.price > 10000) || startingGPU;

                const build = attemptToFillBuild(budget, cpu, startingGPU, useCase, contextData, overrides, exclusions);
                if (build) {
                    bestBuild = build;
                    break;
                }
            }
        }

        // --- STRATEGY 3: OFFICE / HOME MEDIA (No Discrete GPU) ---
        else {
            // Filter CPUs: Must have iGPU
            let validCPUs = sortedCPUs.filter(c => c.integrated_graphics);

            // Home Media Rule: Energy efficient (TDP <= 65W) and avoid Overkill (High-End)
            if (useCase === UseCase.HOME_MEDIA) {
                validCPUs = validCPUs.filter(c => c.tdp <= 65);
                // Exclude obvious high-end chips by price or naming convention if possible
                // Heuristic: Don't spend more than 15k on CPU for media
                validCPUs = validCPUs.filter(c => c.price < 15000);
            }

            // Office Rule: Just get the job done, avoid overkill
            if (useCase === UseCase.OFFICE) {
                validCPUs = validCPUs.filter(c => c.price < 20000);
            }

            for (const cpu of validCPUs) {
                const build = attemptToFillBuild(budget, cpu, null, useCase, contextData, overrides, exclusions);
                if (build) {
                    bestBuild = build;
                    break;
                }
            }
        }

        // --- FINALIZE ---
        if (bestBuild) {
            bestBuild = optimizeBuild(bestBuild, budget, useCase, contextData);

            let status: BuildResult['status'] = 'BALANCED';
            const gpuShare = bestBuild.gpu ? bestBuild.gpu.price / bestBuild.totalPrice : 0;

            if (useCase === UseCase.GAMING && gpuShare > 0.45) status = 'OPTIMAL';
            if (useCase === UseCase.GAMING && gpuShare < 0.25) status = 'BOTTLENECK';
            if ((useCase === UseCase.OFFICE || useCase === UseCase.HOME_MEDIA) && bestBuild.cpu.price > 10000) status = 'OVERKILL';

            setBuildResult({ success: true, build: bestBuild, status });
        } else {
            setBuildResult({ success: false, build: null, error: "Неможливо підібрати комплектуючі під задані критерії та бюджет." });
        }

    }, [contextData]);

    return { generateBuild, buildResult };
};

// --- CORE LOGIC ---

function attemptToFillBuild(
    totalBudget: number,
    cpu: CPU,
    gpu: GPU | null,
    useCase: UseCase,
    data: any,
    overrides: Partial<PCBuild> = {},
    exclusions: Set<string> = new Set()
): PCBuild | null {
    const { motherboards, ramModules, storageDrives, psus, cases, coolers } = data;

    // Apply overrides if present
    if (overrides.cpu) cpu = overrides.cpu;
    if (overrides.gpu !== undefined) gpu = overrides.gpu;

    // Check if components are excluded (though usually passed as params, consistency check)
    if (exclusions.has('GPU')) gpu = null;

    let currentCost = 0;
    if (!exclusions.has('CPU')) currentCost += cpu.price;
    if (!exclusions.has('GPU') && gpu) currentCost += gpu.price;

    let remaining = totalBudget - currentCost;

    // --- MOTHERBOARD ---
    let mobo: Motherboard;
    if (overrides.motherboard) {
        mobo = overrides.motherboard;
    } else if (exclusions.has('Motherboard')) {
        mobo = motherboards[0]; // Stub or special handling needed? Let's assume user HAS one.
    } else {
        let validMobos = motherboards
            .filter((m: Motherboard) => m.socket === cpu.socket)
            .filter((m: Motherboard) => m.price <= remaining);

        if (useCase === UseCase.OFFICE || useCase === UseCase.HOME_MEDIA) {
            validMobos.sort((a: Motherboard, b: Motherboard) => a.price - b.price);
        } else {
            validMobos = validMobos.filter((m: Motherboard) => m.price <= cpu.price * 1.5);
            validMobos.sort((a: Motherboard, b: Motherboard) => b.price - a.price);
        }

        mobo = validMobos[0];
        if (useCase !== UseCase.OFFICE && validMobos.length > 0) {
            mobo = validMobos.find(m => m.price >= cpu.price * 0.5) || validMobos[0];
        }
    }

    if (!mobo) return null;
    if (!exclusions.has('Motherboard')) {
        if (mobo.price > remaining) return null;
        remaining -= mobo.price;
    }

    // --- RAM ---
    let ram: RAM;
    if (overrides.ram) {
        ram = overrides.ram;
    } else if (exclusions.has('RAM')) {
        ram = ramModules[0];
    } else {
        let validRam = ramModules.filter((r: RAM) => r.memory_type === mobo.ram_type);
        let targetRam = 16;
        if (useCase === UseCase.WORKSTATION || totalBudget > 50000) targetRam = 32;

        ram = validRam.find((r: RAM) => r.capacity_gb === targetRam && r.price <= remaining);
        if (!ram) ram = validRam.find((r: RAM) => r.capacity_gb === 16 && r.price <= remaining);
    }

    if (!ram) return null;
    if (!exclusions.has('RAM')) {
        if (ram.price > remaining) return null;
        remaining -= ram.price;
    }

    // --- COOLER ---
    let cooler: Cooler;
    if (overrides.cooler) {
        cooler = overrides.cooler;
    } else if (exclusions.has('Cooler')) {
        cooler = coolers[0];
    } else {
        let validCoolers = coolers.filter((c: Cooler) => c.supported_sockets.includes(cpu.socket) && c.max_tdp >= cpu.tdp);
        if (useCase === UseCase.HOME_MEDIA) {
            cooler = validCoolers.filter(c => c.price <= remaining).sort((a, b) => a.noise_level_db - b.noise_level_db)[0];
        } else if (useCase === UseCase.OFFICE) {
            cooler = validCoolers.filter(c => c.price <= remaining).sort((a, b) => a.price - b.price)[0];
        } else {
            cooler = validCoolers.filter(c => c.price <= remaining && c.price <= cpu.price * 0.6).sort((a, b) => b.price - a.price)[0];
        }
    }

    if (!cooler) return null;
    if (!exclusions.has('Cooler')) {
        if (cooler.price > remaining) return null;
        remaining -= cooler.price;
    }

    // --- PSU ---
    let psu: PSU;
    if (overrides.psu) {
        psu = overrides.psu;
    } else if (exclusions.has('PSU')) {
        psu = psus[0];
    } else {
        const systemOverhead = 70;
        const baseLoad = cpu.tdp + (gpu ? gpu.tdp : 0) + systemOverhead;
        const recommendedWattage = Math.ceil(baseLoad * 1.35);

        let validPSUs = psus.filter((p: PSU) => p.wattage >= recommendedWattage && p.price <= remaining);
        if (useCase === UseCase.GAMING && gpu && gpu.price > 20000) {
            psu = validPSUs.find(p => p.certification.includes('Gold'))!;
        }

        if (!psu) {
            if (useCase === UseCase.WORKSTATION) {
                psu = validPSUs.sort((a, b) => b.price - a.price)[0];
            } else {
                psu = validPSUs.sort((a, b) => a.price - b.price)[0];
            }
        }
    }

    if (!psu) return null;
    if (!exclusions.has('PSU')) {
        if (psu.price > remaining) return null;
        remaining -= psu.price;
    }

    // --- STORAGE ---
    let storage: Storage;
    if (overrides.storage) {
        storage = overrides.storage;
    } else if (exclusions.has('Storage')) {
        storage = storageDrives[0];
    } else {
        storage = storageDrives.find(s => s.drive_type.includes('SSD') && s.capacity_gb === 1000 && s.price <= remaining)!;
        if (!storage) storage = storageDrives.find(s => s.drive_type.includes('SSD') && s.capacity_gb >= 480 && s.price <= remaining)!;
    }

    if (!storage) return null;
    if (!exclusions.has('Storage')) {
        if (storage.price > remaining) return null;
        remaining -= storage.price;
    }

    // --- CASE ---
    let pcCase: Case;
    if (overrides.pc_case) {
        pcCase = overrides.pc_case;
    } else if (exclusions.has('Case')) {
        pcCase = cases[0];
    } else {
        let validCases = cases.filter(c => c.form_factor_support.includes(mobo.form_factor) && c.price <= remaining);
        if (gpu) validCases = validCases.filter(c => c.max_gpu_length_mm >= gpu.length_mm);
        validCases.sort((a, b) => a.price - b.price);

        if (gpu && gpu.price > 30000) {
            pcCase = validCases.find(c => c.price > 2000) || validCases[validCases.length - 1];
        } else {
            pcCase = validCases[0];
        }
    }

    if (!pcCase) return null;
    if (!exclusions.has('Case') && pcCase.price > remaining) return null;

    const baseLoad = cpu.tdp + (gpu ? gpu.tdp : 0) + 70;
    const loadPercentage = Math.round((baseLoad / psu.wattage) * 100);

    const actualBuild: PCBuild = {
        cpu,
        gpu: exclusions.has('GPU') ? null : gpu,
        motherboard: mobo,
        ram,
        cooler,
        psu,
        storage,
        pc_case: pcCase,
        totalPrice: totalBudget - (exclusions.has('Case') ? remaining : remaining - pcCase.price), // Roughly
        notes: [
            `Chipset: ${mobo.chipset}`,
            `Power Usage: ~${baseLoad}W (${loadPercentage}% Load)`
        ]
    };

    // Recalculate totalPrice based on what's NOT excluded
    let finalPrice = 0;
    if (!exclusions.has('CPU')) finalPrice += cpu.price;
    if (!exclusions.has('GPU') && actualBuild.gpu) finalPrice += actualBuild.gpu.price;
    if (!exclusions.has('Motherboard')) finalPrice += mobo.price;
    if (!exclusions.has('RAM')) finalPrice += ram.price;
    if (!exclusions.has('Cooler')) finalPrice += cooler.price;
    if (!exclusions.has('PSU')) finalPrice += psu.price;
    if (!exclusions.has('Storage')) finalPrice += storage.price;
    if (!exclusions.has('Case')) finalPrice += pcCase.price;

    actualBuild.totalPrice = finalPrice;

    return actualBuild;
}

function optimizeBuild(build: PCBuild, budget: number, useCase: UseCase, data: any): PCBuild {
    let current = { ...build };
    let remaining = budget - current.totalPrice;
    const { ramModules, storageDrives, gpus } = data;

    // WORKSTATION STRATEGY: Maxed CPU? Now upgrade GPU.
    if (useCase === UseCase.WORKSTATION && current.gpu && remaining > 3000) {
        // Try to find a better GPU
        const betterGPU = gpus
            .filter((g: GPU) => g.price <= (current.gpu!.price + remaining))
            .sort((a: GPU, b: GPU) => b.price - a.price)[0];

        if (betterGPU && betterGPU.price > current.gpu.price) {
            remaining -= (betterGPU.price - current.gpu.price);
            current.gpu = betterGPU;
        }
    }

    // GENERAL: Upgrade RAM if cheap
    if (current.ram.capacity_gb < 32 && remaining > 1500) {
        const betterRam = ramModules.find((r: RAM) => r.memory_type === current.ram.memory_type && r.capacity_gb === 32 && r.price <= (current.ram.price + remaining));
        if (betterRam) {
            remaining -= (betterRam.price - current.ram.price);
            current.ram = betterRam;
        }
    }

    // GENERAL: Upgrade Storage
    if (remaining > 1000) {
        const betterStorage = storageDrives
            .filter((s: Storage) => s.capacity_gb > current.storage.capacity_gb && s.price <= (current.storage.price + remaining))
            .sort((a: Storage, b: Storage) => b.capacity_gb - a.capacity_gb)[0];
        if (betterStorage) {
            remaining -= (betterStorage.price - current.storage.price);
            current.storage = betterStorage;
        }
    }

    current.totalPrice = budget - remaining;
    return current;
}