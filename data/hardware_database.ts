import { CPU, GPU, Motherboard, RAM, Storage, PSU, Case, Cooler } from '../types';

export const CPUs: CPU[] = [
  // --- AM4 (Budget / Legacy) ---
  { id: 'cpu_am4_1', type: 'CPU', brand: 'AMD', model: 'Athlon 3000G', socket: 'AM4', cores: 2, threads: 4, base_clock: 3.5, tdp: 35, integrated_graphics: true, price: 1800, image: 'cpu_athlon' },
  { id: 'cpu_am4_2', type: 'CPU', brand: 'AMD', model: 'Ryzen 3 3200G', socket: 'AM4', cores: 4, threads: 4, base_clock: 3.6, tdp: 65, integrated_graphics: true, price: 3100, image: 'cpu_r3' },
  { id: 'cpu_am4_3', type: 'CPU', brand: 'AMD', model: 'Ryzen 3 4100', socket: 'AM4', cores: 4, threads: 8, base_clock: 3.8, tdp: 65, integrated_graphics: false, price: 2600, image: 'cpu_r3_4100' },
  { id: 'cpu_am4_4', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 4500', socket: 'AM4', cores: 6, threads: 12, base_clock: 3.6, tdp: 65, integrated_graphics: false, price: 3000, image: 'cpu_r5_4500' },
  { id: 'cpu_am4_5', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 5500', socket: 'AM4', cores: 6, threads: 12, base_clock: 3.6, tdp: 65, integrated_graphics: false, price: 3800, image: 'cpu_r5_5500' },
  { id: 'cpu_am4_6', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 5600G', socket: 'AM4', cores: 6, threads: 12, base_clock: 3.9, tdp: 65, integrated_graphics: true, price: 5200, image: 'cpu_apu' },
  { id: 'cpu_am4_7', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 5600', socket: 'AM4', cores: 6, threads: 12, base_clock: 3.5, tdp: 65, integrated_graphics: false, price: 4700, image: 'cpu_r5' },
  { id: 'cpu_am4_8', type: 'CPU', brand: 'AMD', model: 'Ryzen 7 5700X', socket: 'AM4', cores: 8, threads: 16, base_clock: 3.4, tdp: 65, integrated_graphics: false, price: 6800, image: 'cpu_r7_5700x' },
  { id: 'cpu_am4_9', type: 'CPU', brand: 'AMD', model: 'Ryzen 7 5800X3D', socket: 'AM4', cores: 8, threads: 16, base_clock: 3.4, tdp: 105, integrated_graphics: false, price: 12500, image: 'cpu_r7_x3d_am4' },

  // --- LGA1700 (Intel 12/13/14th Gen) ---
  { id: 'cpu_intel_1', type: 'CPU', brand: 'Intel', model: 'Celeron G6900', socket: 'LGA1700', cores: 2, threads: 2, base_clock: 3.4, tdp: 46, integrated_graphics: true, price: 2100, image: 'cpu_celeron' },
  { id: 'cpu_intel_2', type: 'CPU', brand: 'Intel', model: 'Pentium Gold G7400', socket: 'LGA1700', cores: 2, threads: 4, base_clock: 3.7, tdp: 46, integrated_graphics: true, price: 3400, image: 'cpu_pentium' },
  { id: 'cpu_intel_3', type: 'CPU', brand: 'Intel', model: 'Core i3-12100F', socket: 'LGA1700', cores: 4, threads: 8, base_clock: 3.3, tdp: 58, integrated_graphics: false, price: 3800, image: 'cpu_i3' },
  { id: 'cpu_intel_4', type: 'CPU', brand: 'Intel', model: 'Core i3-12100', socket: 'LGA1700', cores: 4, threads: 8, base_clock: 3.3, tdp: 60, integrated_graphics: true, price: 4800, image: 'cpu_i3_igpu' },
  { id: 'cpu_intel_5', type: 'CPU', brand: 'Intel', model: 'Core i3-14100F', socket: 'LGA1700', cores: 4, threads: 8, base_clock: 3.5, tdp: 60, integrated_graphics: false, price: 4900, image: 'cpu_i3_14' },
  { id: 'cpu_intel_6', type: 'CPU', brand: 'Intel', model: 'Core i5-12400F', socket: 'LGA1700', cores: 6, threads: 12, base_clock: 2.5, tdp: 65, integrated_graphics: false, price: 5200, image: 'cpu_i5_12' },
  { id: 'cpu_intel_7', type: 'CPU', brand: 'Intel', model: 'Core i5-13400F', socket: 'LGA1700', cores: 10, threads: 16, base_clock: 2.5, tdp: 65, integrated_graphics: false, price: 8500, image: 'cpu_i5_13' },
  { id: 'cpu_intel_8', type: 'CPU', brand: 'Intel', model: 'Core i5-13600K', socket: 'LGA1700', cores: 14, threads: 20, base_clock: 3.5, tdp: 125, integrated_graphics: true, price: 12800, image: 'cpu_i5_k' },
  { id: 'cpu_intel_9', type: 'CPU', brand: 'Intel', model: 'Core i7-14700K', socket: 'LGA1700', cores: 20, threads: 28, base_clock: 3.4, tdp: 125, integrated_graphics: true, price: 17800, image: 'cpu_i7' },
  { id: 'cpu_intel_10', type: 'CPU', brand: 'Intel', model: 'Core i9-14900K', socket: 'LGA1700', cores: 24, threads: 32, base_clock: 3.2, tdp: 125, integrated_graphics: true, price: 25000, image: 'cpu_i9' },

  // --- AM5 (Current Gen) ---
  { id: 'cpu_am5_1', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 7500F', socket: 'AM5', cores: 6, threads: 12, base_clock: 3.7, tdp: 65, integrated_graphics: false, price: 7200, image: 'cpu_7500f' },
  { id: 'cpu_am5_2', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 7600', socket: 'AM5', cores: 6, threads: 12, base_clock: 3.8, tdp: 65, integrated_graphics: true, price: 8500, image: 'cpu_7600' },
  { id: 'cpu_am5_3', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 7600X', socket: 'AM5', cores: 6, threads: 12, base_clock: 4.7, tdp: 105, integrated_graphics: true, price: 9200, image: 'cpu_r5_am5' },
  { id: 'cpu_am5_4', type: 'CPU', brand: 'AMD', model: 'Ryzen 7 7700', socket: 'AM5', cores: 8, threads: 16, base_clock: 3.8, tdp: 65, integrated_graphics: true, price: 11500, image: 'cpu_r7_7700' },
  { id: 'cpu_am5_5', type: 'CPU', brand: 'AMD', model: 'Ryzen 7 7800X3D', socket: 'AM5', cores: 8, threads: 16, base_clock: 4.2, tdp: 120, integrated_graphics: true, price: 16500, image: 'cpu_r7_x3d' },
  { id: 'cpu_am5_6', type: 'CPU', brand: 'AMD', model: 'Ryzen 9 7950X', socket: 'AM5', cores: 16, threads: 32, base_clock: 4.5, tdp: 170, integrated_graphics: true, price: 22000, image: 'cpu_r9' },
  { id: 'cpu_am5_7', type: 'CPU', brand: 'AMD', model: 'Ryzen 5 8600G', socket: 'AM5', cores: 6, threads: 12, base_clock: 4.3, tdp: 65, integrated_graphics: true, price: 8800, image: 'cpu_apu_am5' },
];

export const GPUs: GPU[] = [
  // --- Low End ---
  { id: 'gpu_1', type: 'GPU', brand: 'NVIDIA', model: 'GeForce GT 1030', vram_gb: 2, tdp: 30, length_mm: 150, benchmark_score: 15, price: 3200, image: 'gpu_1030' },
  { id: 'gpu_2', type: 'GPU', brand: 'AMD', model: 'Radeon RX 550', vram_gb: 4, tdp: 50, length_mm: 170, benchmark_score: 20, price: 3500, image: 'gpu_550' },
  { id: 'gpu_3', type: 'GPU', brand: 'AMD', model: 'Radeon RX 580 (Refurb)', vram_gb: 8, tdp: 185, length_mm: 240, benchmark_score: 45, price: 4200, image: 'gpu_580' },
  
  // --- Entry Level ---
  { id: 'gpu_4', type: 'GPU', brand: 'NVIDIA', model: 'GTX 1650', vram_gb: 4, tdp: 75, length_mm: 170, benchmark_score: 35, price: 6500, image: 'gpu_1650' },
  { id: 'gpu_5', type: 'GPU', brand: 'AMD', model: 'Radeon RX 6400', vram_gb: 4, tdp: 53, length_mm: 160, benchmark_score: 38, price: 6200, image: 'gpu_6400' },
  { id: 'gpu_6', type: 'GPU', brand: 'AMD', model: 'Radeon RX 6500 XT', vram_gb: 4, tdp: 107, length_mm: 180, benchmark_score: 42, price: 7200, image: 'gpu_6500xt' },
  { id: 'gpu_7', type: 'GPU', brand: 'Intel', model: 'Arc A380', vram_gb: 6, tdp: 75, length_mm: 190, benchmark_score: 40, price: 5800, image: 'gpu_a380' },

  // --- Budget Gaming ---
  { id: 'gpu_8', type: 'GPU', brand: 'AMD', model: 'Radeon RX 6600', vram_gb: 8, tdp: 132, length_mm: 200, benchmark_score: 65, price: 9500, image: 'gpu_6600' },
  { id: 'gpu_9', type: 'GPU', brand: 'NVIDIA', model: 'RTX 3050 6GB', vram_gb: 6, tdp: 70, length_mm: 200, benchmark_score: 55, price: 9200, image: 'gpu_3050' },
  { id: 'gpu_10', type: 'GPU', brand: 'NVIDIA', model: 'RTX 3050 8GB', vram_gb: 8, tdp: 130, length_mm: 240, benchmark_score: 60, price: 10500, image: 'gpu_3050_8' },
  { id: 'gpu_11', type: 'GPU', brand: 'Intel', model: 'Arc A750', vram_gb: 8, tdp: 225, length_mm: 280, benchmark_score: 82, price: 9900, image: 'gpu_arc' },
  { id: 'gpu_12', type: 'GPU', brand: 'NVIDIA', model: 'RTX 3060 12GB', vram_gb: 12, tdp: 170, length_mm: 245, benchmark_score: 85, price: 12800, image: 'gpu_3060' },

  // --- Mid Range ---
  { id: 'gpu_13', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4060', vram_gb: 8, tdp: 115, length_mm: 240, benchmark_score: 95, price: 13900, image: 'gpu_4060' },
  { id: 'gpu_14', type: 'GPU', brand: 'AMD', model: 'Radeon RX 7600', vram_gb: 8, tdp: 165, length_mm: 240, benchmark_score: 90, price: 12500, image: 'gpu_7600' },
  { id: 'gpu_15', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4060 Ti 8GB', vram_gb: 8, tdp: 160, length_mm: 250, benchmark_score: 100, price: 17500, image: 'gpu_4060ti' },
  { id: 'gpu_16', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4060 Ti 16GB', vram_gb: 16, tdp: 165, length_mm: 250, benchmark_score: 105, price: 21000, image: 'gpu_4060ti16' },
  { id: 'gpu_17', type: 'GPU', brand: 'AMD', model: 'Radeon RX 7700 XT', vram_gb: 12, tdp: 245, length_mm: 280, benchmark_score: 120, price: 20500, image: 'gpu_7700xt' },
  { id: 'gpu_18', type: 'GPU', brand: 'AMD', model: 'Radeon RX 7800 XT', vram_gb: 16, tdp: 263, length_mm: 290, benchmark_score: 140, price: 25500, image: 'gpu_7800xt' },

  // --- High End ---
  { id: 'gpu_19', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4070 Super', vram_gb: 12, tdp: 220, length_mm: 280, benchmark_score: 150, price: 31000, image: 'gpu_4070s' },
  { id: 'gpu_20', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4070 Ti Super', vram_gb: 16, tdp: 285, length_mm: 310, benchmark_score: 175, price: 37500, image: 'gpu_4070ti' },
  { id: 'gpu_21', type: 'GPU', brand: 'AMD', model: 'Radeon RX 7900 XT', vram_gb: 20, tdp: 315, length_mm: 320, benchmark_score: 190, price: 38000, image: 'gpu_7900xt' },
  { id: 'gpu_22', type: 'GPU', brand: 'AMD', model: 'Radeon RX 7900 XTX', vram_gb: 24, tdp: 355, length_mm: 330, benchmark_score: 240, price: 47000, image: 'gpu_7900xtx' },
  { id: 'gpu_23', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4080 Super', vram_gb: 16, tdp: 320, length_mm: 330, benchmark_score: 220, price: 51000, image: 'gpu_4080' },
  { id: 'gpu_24', type: 'GPU', brand: 'NVIDIA', model: 'RTX 4090', vram_gb: 24, tdp: 450, length_mm: 340, benchmark_score: 300, price: 88000, image: 'gpu_4090' },
];

export const Motherboards: Motherboard[] = [
  // --- AM4 ---
  { id: 'mb_am4_1', type: 'Motherboard', brand: 'Biostar', model: 'A320MH', socket: 'AM4', chipset: 'A320', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 32, price: 1800, image: 'mb_a320' },
  { id: 'mb_am4_2', type: 'Motherboard', brand: 'Gigabyte', model: 'A520M K', socket: 'AM4', chipset: 'A520', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 64, price: 2400, image: 'mb_a520' },
  { id: 'mb_am4_3', type: 'Motherboard', brand: 'Gigabyte', model: 'B450M S2H', socket: 'AM4', chipset: 'B450', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 64, price: 2700, image: 'mb_b450' },
  { id: 'mb_am4_4', type: 'Motherboard', brand: 'ASUS', model: 'Prime B550M-K', socket: 'AM4', chipset: 'B550', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 128, price: 3500, image: 'mb_b550_prime' },
  { id: 'mb_am4_5', type: 'Motherboard', brand: 'MSI', model: 'B550-A PRO', socket: 'AM4', chipset: 'B550', form_factor: 'ATX', ram_type: 'DDR4', max_ram_gb: 128, price: 4900, image: 'mb_b550_a' },

  // --- LGA1700 ---
  { id: 'mb_1700_1', type: 'Motherboard', brand: 'MSI', model: 'PRO H610M-E', socket: 'LGA1700', chipset: 'H610', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 64, price: 2900, image: 'mb_h610' },
  { id: 'mb_1700_2', type: 'Motherboard', brand: 'ASUS', model: 'Prime H610M-K', socket: 'LGA1700', chipset: 'H610', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 64, price: 3200, image: 'mb_h610_asus' },
  { id: 'mb_1700_3', type: 'Motherboard', brand: 'Gigabyte', model: 'B760M DS3H DDR4', socket: 'LGA1700', chipset: 'B760', form_factor: 'mATX', ram_type: 'DDR4', max_ram_gb: 128, price: 4500, image: 'mb_b760_d4' },
  { id: 'mb_1700_4', type: 'Motherboard', brand: 'Gigabyte', model: 'B760 Gaming X', socket: 'LGA1700', chipset: 'B760', form_factor: 'ATX', ram_type: 'DDR5', max_ram_gb: 192, price: 6500, image: 'mb_b760_d5' },
  { id: 'mb_1700_5', type: 'Motherboard', brand: 'MSI', model: 'MAG Z790 Tomahawk WiFi', socket: 'LGA1700', chipset: 'Z790', form_factor: 'ATX', ram_type: 'DDR5', max_ram_gb: 192, price: 13800, image: 'mb_z790' },

  // --- AM5 ---
  { id: 'mb_am5_1', type: 'Motherboard', brand: 'ASRock', model: 'A620M-HDV/M.2', socket: 'AM5', chipset: 'A620', form_factor: 'mATX', ram_type: 'DDR5', max_ram_gb: 64, price: 3800, image: 'mb_a620' },
  { id: 'mb_am5_2', type: 'Motherboard', brand: 'ASRock', model: 'B650M-HDV/M.2', socket: 'AM5', chipset: 'B650', form_factor: 'mATX', ram_type: 'DDR5', max_ram_gb: 96, price: 5400, image: 'mb_b650' },
  { id: 'mb_am5_3', type: 'Motherboard', brand: 'Gigabyte', model: 'B650 Gaming X AX', socket: 'AM5', chipset: 'B650', form_factor: 'ATX', ram_type: 'DDR5', max_ram_gb: 192, price: 8200, image: 'mb_b650_x' },
  { id: 'mb_am5_4', type: 'Motherboard', brand: 'ASUS', model: 'ROG Strix X670E-F Gaming', socket: 'AM5', chipset: 'X670E', form_factor: 'ATX', ram_type: 'DDR5', max_ram_gb: 192, price: 15500, image: 'mb_x670' },
];

export const RAMModules: RAM[] = [
  // --- DDR4 ---
  { id: 'ram_d4_1', type: 'RAM', brand: 'G.Skill', model: 'Aegis 8GB', memory_type: 'DDR4', capacity_gb: 8, modules: 1, speed_mhz: 3000, price: 750, image: 'ram_8' },
  { id: 'ram_d4_2', type: 'RAM', brand: 'Kingston', model: 'Fury Beast 8GB', memory_type: 'DDR4', capacity_gb: 8, modules: 1, speed_mhz: 3200, price: 900, image: 'ram_8_fast' },
  { id: 'ram_d4_3', type: 'RAM', brand: 'G.Skill', model: 'Aegis 16GB (2x8)', memory_type: 'DDR4', capacity_gb: 16, modules: 2, speed_mhz: 3200, price: 1500, image: 'ram_16' },
  { id: 'ram_d4_4', type: 'RAM', brand: 'Kingston', model: 'Fury Beast 16GB (2x8)', memory_type: 'DDR4', capacity_gb: 16, modules: 2, speed_mhz: 3200, price: 1700, image: 'ram_16_king' },
  { id: 'ram_d4_5', type: 'RAM', brand: 'G.Skill', model: 'Ripjaws V 32GB (2x16)', memory_type: 'DDR4', capacity_gb: 32, modules: 2, speed_mhz: 3600, price: 3200, image: 'ram_32' },
  { id: 'ram_d4_6', type: 'RAM', brand: 'Kingston', model: 'Fury Renegade 32GB (2x16)', memory_type: 'DDR4', capacity_gb: 32, modules: 2, speed_mhz: 3600, price: 3800, image: 'ram_32_fast' },

  // --- DDR5 ---
  { id: 'ram_d5_1', type: 'RAM', brand: 'Crucial', model: 'Basic 16GB (2x8)', memory_type: 'DDR5', capacity_gb: 16, modules: 2, speed_mhz: 4800, price: 2800, image: 'ram_d5_16' },
  { id: 'ram_d5_2', type: 'RAM', brand: 'Kingston', model: 'Fury Beast 32GB (2x16)', memory_type: 'DDR5', capacity_gb: 32, modules: 2, speed_mhz: 5200, price: 4200, image: 'ram_d5_32' },
  { id: 'ram_d5_3', type: 'RAM', brand: 'G.Skill', model: 'Flare X5 32GB (2x16)', memory_type: 'DDR5', capacity_gb: 32, modules: 2, speed_mhz: 6000, price: 4900, image: 'ram_d5_flare' },
  { id: 'ram_d5_4', type: 'RAM', brand: 'Kingston', model: 'Fury Beast 64GB (2x32)', memory_type: 'DDR5', capacity_gb: 64, modules: 2, speed_mhz: 6000, price: 10200, image: 'ram_d5_64' },
];

export const Coolers: Cooler[] = [
  // --- Budget ---
  { id: 'col_1', type: 'Cooler', brand: 'ID-Cooling', model: 'DK-03', supported_sockets: ['AM4', 'AM5'], max_tdp: 95, noise_level_db: 25, price: 300, image: 'col_basic' },
  { id: 'col_2', type: 'Cooler', brand: 'DeepCool', model: 'Theta 20', supported_sockets: ['LGA1700'], max_tdp: 95, noise_level_db: 28, price: 350, image: 'col_intel' },
  { id: 'col_3', type: 'Cooler', brand: 'DeepCool', model: 'Gammaxx 300', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 130, noise_level_db: 21, price: 750, image: 'col_gammaxx' },
  { id: 'col_4', type: 'Cooler', brand: 'ID-Cooling', model: 'SE-214-XT', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 180, noise_level_db: 24, price: 900, image: 'col_se214' },
  { id: 'col_5', type: 'Cooler', brand: 'DeepCool', model: 'AG400', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 200, noise_level_db: 28, price: 1100, image: 'col_ag400' },

  // --- Mid/High ---
  { id: 'col_6', type: 'Cooler', brand: 'Be Quiet!', model: 'Pure Rock 2', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 150, noise_level_db: 26, price: 1800, image: 'col_pure' },
  { id: 'col_7', type: 'Cooler', brand: 'DeepCool', model: 'AK620', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 260, noise_level_db: 28, price: 3100, image: 'col_ak620' },
  { id: 'col_8', type: 'Cooler', brand: 'Noctua', model: 'NH-D15', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 220, noise_level_db: 24, price: 4700, image: 'col_d15' },
  { id: 'col_9', type: 'Cooler', brand: 'Arctic', model: 'Liquid Freezer II 240', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 280, noise_level_db: 32, price: 4100, image: 'col_aio' },
  { id: 'col_10', type: 'Cooler', brand: 'NZXT', model: 'Kraken 360', supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 350, noise_level_db: 32, price: 9800, image: 'col_kraken' },
];

export const StorageDrives: Storage[] = [
  // --- Budget ---
  { id: 'ssd_1', type: 'Storage', brand: 'Patriot', model: 'P300 256GB', drive_type: 'SSD NVMe', capacity_gb: 256, read_speed_mb: 1700, price: 900, image: 'ssd_256' },
  { id: 'ssd_2', type: 'Storage', brand: 'Kingston', model: 'A400 480GB', drive_type: 'SSD SATA', capacity_gb: 480, read_speed_mb: 500, price: 1300, image: 'ssd_sata' },
  { id: 'ssd_3', type: 'Storage', brand: 'Kingston', model: 'NV2 500GB', drive_type: 'SSD NVMe', capacity_gb: 500, read_speed_mb: 3500, price: 1550, image: 'ssd_500' },
  { id: 'ssd_4', type: 'Storage', brand: 'Crucial', model: 'P3 1TB', drive_type: 'SSD NVMe', capacity_gb: 1000, read_speed_mb: 3500, price: 2500, image: 'ssd_1tb' },

  // --- High Perf ---
  { id: 'ssd_5', type: 'Storage', brand: 'Samsung', model: '970 EVO Plus 1TB', drive_type: 'SSD NVMe', capacity_gb: 1000, read_speed_mb: 3500, price: 3100, image: 'ssd_evo' },
  { id: 'ssd_6', type: 'Storage', brand: 'Kingston', model: 'KC3000 1TB', drive_type: 'SSD NVMe', capacity_gb: 1000, read_speed_mb: 7000, price: 3500, image: 'ssd_kc' },
  { id: 'ssd_7', type: 'Storage', brand: 'Samsung', model: '990 PRO 2TB', drive_type: 'SSD NVMe', capacity_gb: 2000, read_speed_mb: 7450, price: 7600, image: 'ssd_pro' },
  { id: 'hdd_1', type: 'Storage', brand: 'Seagate', model: 'BarraCuda 2TB', drive_type: 'HDD', capacity_gb: 2000, read_speed_mb: 190, price: 2700, image: 'hdd' },
];

export const PSUs: PSU[] = [
  // --- Budget ---
  { id: 'psu_1', type: 'PSU', brand: 'Gamemax', model: 'GM-400', wattage: 400, certification: 'None', modular: false, price: 700, image: 'psu_gm' },
  { id: 'psu_2', type: 'PSU', brand: 'Aerocool', model: 'VX PLUS 500', wattage: 500, certification: 'None', modular: false, price: 1100, image: 'psu_vx' },
  { id: 'psu_3', type: 'PSU', brand: 'DeepCool', model: 'PF500', wattage: 500, certification: '80+ Bronze', modular: false, price: 1800, image: 'psu_pf' },
  { id: 'psu_4', type: 'PSU', brand: 'Chieftec', model: 'Proton 600W', wattage: 600, certification: '80+ Bronze', modular: true, price: 2600, image: 'psu_prot' },

  // --- Quality ---
  { id: 'psu_5', type: 'PSU', brand: 'MSI', model: 'MAG A650BN', wattage: 650, certification: '80+ Bronze', modular: false, price: 2500, image: 'psu_bn' },
  { id: 'psu_6', type: 'PSU', brand: 'Be Quiet!', model: 'System Power 10 650W', wattage: 650, certification: '80+ Bronze', modular: false, price: 3100, image: 'psu_sys' },
  { id: 'psu_7', type: 'PSU', brand: 'MSI', model: 'MPG A850G', wattage: 850, certification: '80+ Gold', modular: true, price: 5600, image: 'psu_mpg' },
  { id: 'psu_8', type: 'PSU', brand: 'Corsair', model: 'RM850e', wattage: 850, certification: '80+ Gold', modular: true, price: 6000, image: 'psu_rm' },
  { id: 'psu_9', type: 'PSU', brand: 'Seasonic', model: 'Vertex GX-1000', wattage: 1000, certification: '80+ Gold', modular: true, price: 8300, image: 'psu_sea' },
];

export const Cases: Case[] = [
  // --- Budget ---
  { id: 'case_1', type: 'Case', brand: 'Vinga', model: 'CS210B', form_factor_support: ['ATX', 'mATX'], max_gpu_length_mm: 350, price: 900, image: 'case_vinga' },
  { id: 'case_2', type: 'Case', brand: 'Gamemax', model: 'G561', form_factor_support: ['ATX', 'mATX'], max_gpu_length_mm: 360, price: 1200, image: 'case_gm' },
  { id: 'case_3', type: 'Case', brand: 'DeepCool', model: 'Matrexx 30', form_factor_support: ['mATX', 'ITX'], max_gpu_length_mm: 250, price: 1450, image: 'case_30' },
  { id: 'case_4', type: 'Case', brand: '1stPlayer', model: 'X1-AR', form_factor_support: ['ATX', 'mATX'], max_gpu_length_mm: 300, price: 1750, image: 'case_1st' },

  // --- Mid/High ---
  { id: 'case_5', type: 'Case', brand: 'DeepCool', model: 'CC560', form_factor_support: ['ATX', 'mATX'], max_gpu_length_mm: 370, price: 2400, image: 'case_cc' },
  { id: 'case_6', type: 'Case', brand: 'NZXT', model: 'H5 Flow', form_factor_support: ['ATX', 'mATX', 'ITX'], max_gpu_length_mm: 365, price: 4100, image: 'case_h5' },
  { id: 'case_7', type: 'Case', brand: 'Fractal Design', model: 'Pop Air', form_factor_support: ['ATX', 'mATX'], max_gpu_length_mm: 405, price: 4000, image: 'case_pop' },
  { id: 'case_8', type: 'Case', brand: 'Lian Li', model: 'Lancool 216', form_factor_support: ['ATX', 'mATX', 'ITX'], max_gpu_length_mm: 392, price: 4400, image: 'case_216' },
  { id: 'case_9', type: 'Case', brand: 'Lian Li', model: 'O11 Dynamic Evo', form_factor_support: ['ATX', 'mATX'], max_gpu_length_mm: 420, price: 6400, image: 'case_o11' },
];