import React, { createContext, useContext, useState, useEffect, PropsWithChildren } from 'react';
import { CPU, GPU, Motherboard, RAM, Storage, PSU, Case, Cooler } from '../types';
import { 
  CPUs as initialCPUs, 
  GPUs as initialGPUs, 
  Motherboards as initialMotherboards, 
  RAMModules as initialRAM, 
  StorageDrives as initialStorage, 
  PSUs as initialPSUs, 
  Cases as initialCases, 
  Coolers as initialCoolers 
} from '../data/hardware_database';

interface AppSettings {
  userName: string;
  minBudget: number;
  maxBudget: number;
}

interface HardwareContextType {
  cpus: CPU[];
  gpus: GPU[];
  motherboards: Motherboard[];
  ramModules: RAM[];
  storageDrives: Storage[];
  psus: PSU[];
  cases: Case[];
  coolers: Cooler[];
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  addComponent: (type: string, component: any) => void;
  deleteComponent: (type: string, id: string) => void;
  resetDatabase: () => void;
}

const HardwareContext = createContext<HardwareContextType | undefined>(undefined);

// Helper to load from storage or fallback to default
const loadData = <T,>(key: string, defaultData: T): T => {
  if (typeof window === 'undefined') return defaultData;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultData;
};

export const HardwareProvider = ({ children }: PropsWithChildren<{}>) => {
  // Initialize state from LocalStorage
  const [cpus, setCpus] = useState<CPU[]>(() => loadData('db_cpus', initialCPUs));
  const [gpus, setGpus] = useState<GPU[]>(() => loadData('db_gpus', initialGPUs));
  const [motherboards, setMotherboards] = useState<Motherboard[]>(() => loadData('db_mobos', initialMotherboards));
  const [ramModules, setRamModules] = useState<RAM[]>(() => loadData('db_ram', initialRAM));
  const [storageDrives, setStorageDrives] = useState<Storage[]>(() => loadData('db_storage', initialStorage));
  const [psus, setPsus] = useState<PSU[]>(() => loadData('db_psus', initialPSUs));
  const [cases, setCases] = useState<Case[]>(() => loadData('db_cases', initialCases));
  const [coolers, setCoolers] = useState<Cooler[]>(() => loadData('db_coolers', initialCoolers));
  
  const [settings, setSettings] = useState<AppSettings>(() => loadData('app_settings', {
    userName: 'Користувач',
    minBudget: 10000,
    maxBudget: 500000
  }));

  // Save to LocalStorage whenever data changes
  useEffect(() => localStorage.setItem('db_cpus', JSON.stringify(cpus)), [cpus]);
  useEffect(() => localStorage.setItem('db_gpus', JSON.stringify(gpus)), [gpus]);
  useEffect(() => localStorage.setItem('db_mobos', JSON.stringify(motherboards)), [motherboards]);
  useEffect(() => localStorage.setItem('db_ram', JSON.stringify(ramModules)), [ramModules]);
  useEffect(() => localStorage.setItem('db_storage', JSON.stringify(storageDrives)), [storageDrives]);
  useEffect(() => localStorage.setItem('db_psus', JSON.stringify(psus)), [psus]);
  useEffect(() => localStorage.setItem('db_cases', JSON.stringify(cases)), [cases]);
  useEffect(() => localStorage.setItem('db_coolers', JSON.stringify(coolers)), [coolers]);
  useEffect(() => localStorage.setItem('app_settings', JSON.stringify(settings)), [settings]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const addComponent = (type: string, component: any) => {
    const newComponent = { ...component, id: `${type.toLowerCase()}_${Date.now()}` };
    switch (type) {
      case 'CPU': setCpus(prev => [...prev, newComponent]); break;
      case 'GPU': setGpus(prev => [...prev, newComponent]); break;
      case 'Motherboard': setMotherboards(prev => [...prev, newComponent]); break;
      case 'RAM': setRamModules(prev => [...prev, newComponent]); break;
      case 'Storage': setStorageDrives(prev => [...prev, newComponent]); break;
      case 'PSU': setPsus(prev => [...prev, newComponent]); break;
      case 'Case': setCases(prev => [...prev, newComponent]); break;
      case 'Cooler': setCoolers(prev => [...prev, newComponent]); break;
    }
  };

  const deleteComponent = (type: string, id: string) => {
    switch (type) {
      case 'CPU': setCpus(prev => prev.filter(c => c.id !== id)); break;
      case 'GPU': setGpus(prev => prev.filter(c => c.id !== id)); break;
      case 'Motherboard': setMotherboards(prev => prev.filter(c => c.id !== id)); break;
      case 'RAM': setRamModules(prev => prev.filter(c => c.id !== id)); break;
      case 'Storage': setStorageDrives(prev => prev.filter(c => c.id !== id)); break;
      case 'PSU': setPsus(prev => prev.filter(c => c.id !== id)); break;
      case 'Case': setCases(prev => prev.filter(c => c.id !== id)); break;
      case 'Cooler': setCoolers(prev => prev.filter(c => c.id !== id)); break;
    }
  };

  const resetDatabase = () => {
    if (confirm('Ви впевнені? Всі ваші додані компоненти будуть видалені, а база повернеться до початкового стану.')) {
        setCpus(initialCPUs);
        setGpus(initialGPUs);
        setMotherboards(initialMotherboards);
        setRamModules(initialRAM);
        setStorageDrives(initialStorage);
        setPsus(initialPSUs);
        setCases(initialCases);
        setCoolers(initialCoolers);
    }
  };

  return (
    <HardwareContext.Provider value={{ 
      cpus, gpus, motherboards, ramModules, storageDrives, psus, cases, coolers, settings,
      updateSettings, addComponent, deleteComponent, resetDatabase 
    }}>
      {children}
    </HardwareContext.Provider>
  );
};

export const useHardware = () => {
  const context = useContext(HardwareContext);
  if (!context) {
    throw new Error('useHardware must be used within a HardwareProvider');
  }
  return context;
};