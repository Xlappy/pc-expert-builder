import React, { useState, useEffect } from 'react';
import { Cpu, Gamepad2, Briefcase, Coffee, MonitorPlay, CheckCircle2, AlertCircle, Server, Save, Zap, HardDrive, Box, CircuitBoard, DollarSign, Calculator, Fan, Wind, TrendingUp, Sparkles, AlertTriangle, PlusCircle, Settings, RotateCcw, RefreshCcw, EyeOff, Eye, X, Search } from 'lucide-react';
import { usePCBuilder } from './hooks/usePCBuilder';
import { useHardware } from './context/HardwareContext';
import { HardwareTables } from './components/HardwareTables';
import { AddComponentModal } from './components/AddComponentModal';
import { UseCase } from './types';

const SettingsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { settings, updateSettings, resetDatabase } = useHardware();
  const [localName, setLocalName] = useState(settings.userName);
  const [localMin, setLocalMin] = useState(settings.minBudget);
  const [localMax, setLocalMax] = useState(settings.maxBudget);

  if (!isOpen) return null;

  const handleSave = () => {
    updateSettings({
      userName: localName,
      minBudget: Number(localMin),
      maxBudget: Number(localMax)
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-surface border border-gray-600 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden p-6">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary" /> Налаштування
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Ваше Ім'я</label>
            <input
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              className="w-full bg-dark border border-gray-600 rounded p-2 text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Мін. Бюджет</label>
              <input
                type="number"
                value={localMin}
                onChange={(e) => setLocalMin(Number(e.target.value))}
                className="w-full bg-dark border border-gray-600 rounded p-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Макс. Бюджет</label>
              <input
                type="number"
                value={localMax}
                onChange={(e) => setLocalMax(Number(e.target.value))}
                className="w-full bg-dark border border-gray-600 rounded p-2 text-white"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-700">
            <h4 className="text-sm font-bold text-red-400 mb-2">Небезпечна зона</h4>
            <button
              onClick={resetDatabase}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-900/30 border border-red-800 text-red-400 hover:bg-red-900/50 rounded-lg text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Скинути базу даних до заводських
            </button>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg">Скасувати</button>
          <button onClick={handleSave} className="flex-1 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg font-bold">Зберегти</button>
        </div>
      </div>
    </div>
  );
};

const ReplaceComponentModal = ({ isOpen, onClose, type, onSelect }: { isOpen: boolean; onClose: () => void, type: string | null, onSelect: (comp: any) => void }) => {
  const context = useHardware();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name'>('price-asc');

  if (!isOpen || !type) return null;

  const getData = () => {
    switch (type) {
      case 'CPU': return context.cpus;
      case 'GPU': return context.gpus;
      case 'Motherboard': return context.motherboards;
      case 'RAM': return context.ramModules;
      case 'Cooler': return context.coolers;
      case 'PSU': return context.psus;
      case 'Storage': return context.storageDrives;
      case 'Case': return context.cases;
      default: return [];
    }
  }

  const getComponentIcon = () => {
    switch (type) {
      case 'CPU': return <Cpu className="w-5 h-5" />;
      case 'GPU': return <Gamepad2 className="w-5 h-5" />;
      case 'Motherboard': return <CircuitBoard className="w-5 h-5" />;
      case 'RAM': return <Save className="w-5 h-5" />;
      case 'Cooler': return <Fan className="w-5 h-5" />;
      case 'PSU': return <Zap className="w-5 h-5" />;
      case 'Storage': return <HardDrive className="w-5 h-5" />;
      case 'Case': return <Box className="w-5 h-5" />;
      default: return <Server className="w-5 h-5" />;
    }
  };

  const getComponentDetails = (comp: any) => {
    switch (type) {
      case 'CPU':
        return `${comp.cores}C/${comp.threads}T • ${comp.tdp}W • ${comp.socket}`;
      case 'GPU':
        return `${comp.vram_gb}GB VRAM • ${comp.tdp}W • ${comp.length_mm}mm`;
      case 'Motherboard':
        return `${comp.socket} • ${comp.chipset} • ${comp.ram_type}`;
      case 'RAM':
        return `${comp.capacity_gb}GB ${comp.memory_type} • ${comp.speed_mhz}MHz`;
      case 'Cooler':
        return `Max ${comp.max_tdp}W • ${comp.noise_level_db}dB`;
      case 'PSU':
        return `${comp.wattage}W • ${comp.certification}`;
      case 'Storage':
        return `${comp.capacity_gb}GB • ${comp.drive_type} • ${comp.read_speed_mb}MB/s`;
      case 'Case':
        return `Max GPU: ${comp.max_gpu_length_mm}mm • ${comp.form_factor_support.join(', ')}`;
      default:
        return '';
    }
  };

  let filtered = getData().filter(c =>
    c.brand.toLowerCase().includes(search.toLowerCase()) ||
    c.model.toLowerCase().includes(search.toLowerCase())
  );

  // Sort
  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else {
    filtered = [...filtered].sort((a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`));
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn" onClick={onClose}>
      <div className="bg-surface border border-gray-700 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="p-6 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                {getComponentIcon()}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Оберіть {type}</h3>
                <p className="text-sm text-gray-400">Знайдено компонентів: {filtered.length}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search & Sort */}
          <div className="flex gap-3">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                autoFocus
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Пошук за брендом або моделлю..."
                className="w-full bg-dark border border-gray-600 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="bg-dark border border-gray-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary outline-none cursor-pointer"
            >
              <option value="price-asc">Ціна ↑</option>
              <option value="price-desc">Ціна ↓</option>
              <option value="name">Назва</option>
            </select>
          </div>
        </div>

        {/* Component List */}
        <div className="flex-grow overflow-y-auto p-4">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-3">
              <AlertCircle className="w-16 h-16 opacity-50" />
              <p className="text-lg font-medium">Компоненти не знайдено</p>
              <p className="text-sm">Спробуйте змінити критерії пошуку</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {filtered.map(comp => (
                <div
                  key={comp.id}
                  onClick={() => { onSelect(comp); onClose(); }}
                  className="group relative p-4 rounded-xl border border-gray-700/50 bg-gray-900/30 hover:bg-primary/5 hover:border-primary/50 transition-all cursor-pointer overflow-hidden"
                >
                  {/* Hover gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-grow min-w-0">
                      {/* Icon */}
                      <div className="w-14 h-14 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:border-primary/30 transition-all flex-shrink-0">
                        {getComponentIcon()}
                      </div>

                      {/* Info */}
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-base font-bold text-white truncate">
                            {comp.brand} {comp.model}
                          </h4>
                        </div>
                        <p className="text-xs text-gray-400 truncate">
                          {getComponentDetails(comp)}
                        </p>
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-400">
                          {new Intl.NumberFormat('uk-UA').format(comp.price)} ₴
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700/50 bg-gray-800/30">
          <div className="flex items-center justify-between text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Натисніть на компонент для вибору</span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-white transition-all"
            >
              Скасувати
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const App = () => {
  const { settings } = useHardware();
  const [activeTab, setActiveTab] = useState<'builder' | 'knowledge'>('builder');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [budget, setBudget] = useState<number>(30000);
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase>(UseCase.GAMING);
  const [overrides, setOverrides] = useState<Partial<PCBuild>>({});
  const [exclusions, setExclusions] = useState<Set<string>>(new Set());
  const [replaceType, setReplaceType] = useState<string | null>(null);
  const { generateBuild, buildResult } = usePCBuilder();

  useEffect(() => {
    // Ensure budget stays within new bounds if settings change
    if (budget < settings.minBudget) setBudget(settings.minBudget);
    if (budget > settings.maxBudget) setBudget(settings.maxBudget);
  }, [settings.minBudget, settings.maxBudget]);

  useEffect(() => {
    generateBuild(budget, selectedUseCase, overrides, exclusions);
  }, [budget, selectedUseCase, generateBuild, overrides, exclusions]);

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBudget(Number(e.target.value));
  };

  const useCaseIcons = {
    [UseCase.GAMING]: <Gamepad2 className="w-8 h-8" />,
    [UseCase.WORKSTATION]: <Server className="w-8 h-8" />,
    [UseCase.HOME_MEDIA]: <MonitorPlay className="w-8 h-8" />,
    [UseCase.OFFICE]: <Coffee className="w-8 h-8" />
  };

  const useCaseLabels = {
    [UseCase.GAMING]: "Ігровий Монстр",
    [UseCase.WORKSTATION]: "Робоча Станція",
    [UseCase.HOME_MEDIA]: "Домашній Медіа",
    [UseCase.OFFICE]: "Офісний ПК"
  };

  const getStatusBadge = (status: string | undefined) => {
    switch (status) {
      case 'OVERKILL':
        return { text: 'OVERKILL', color: 'text-orange-400 border-orange-500/30 bg-orange-500/10', icon: <AlertTriangle className="w-3 h-3" /> };
      case 'BOTTLENECK':
        return { text: 'BOTTLENECK', color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10', icon: <AlertCircle className="w-3 h-3" /> };
      case 'OPTIMAL':
        return { text: 'OPTIMAL', color: 'text-green-400 border-green-500/30 bg-green-500/10', icon: <CheckCircle2 className="w-3 h-3" /> };
      default:
        return { text: 'BALANCED', color: 'text-blue-400 border-blue-500/30 bg-blue-500/10', icon: <TrendingUp className="w-3 h-3" /> };
    }
  };

  // Calculate percentage for slider background
  const budgetPercent = ((budget - settings.minBudget) / (settings.maxBudget - settings.minBudget)) * 100;

  return (
    <div className="min-h-screen bg-dark text-slate-200 font-sans pb-12 selection:bg-primary selection:text-white">
      <AddComponentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      <ReplaceComponentModal
        isOpen={replaceType !== null}
        onClose={() => setReplaceType(null)}
        type={replaceType}
        onSelect={(comp) => {
          const key = replaceType === 'Case' ? 'pc_case' : replaceType!.toLowerCase() as keyof PCBuild;
          setOverrides(prev => ({ ...prev, [key]: comp }));
        }}
      />

      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-md border-b border-gray-700 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-primary to-accent p-2 rounded-lg shadow-lg shadow-primary/20">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400">
                PC Expert Builder
              </h1>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                Вітаємо, <span className="text-primary font-bold">{settings.userName}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              title="Налаштування"
            >
              <Settings className="w-5 h-5" />
            </button>

            {activeTab === 'knowledge' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-500/20"
              >
                <PlusCircle className="w-4 h-4" />
                Додати
              </button>
            )}

            <nav className="flex gap-1 bg-gray-900/50 p-1.5 rounded-xl border border-gray-700/50">
              <button
                onClick={() => setActiveTab('builder')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === 'builder' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <Calculator className="w-4 h-4" />
                Конфігуратор
              </button>
              <button
                onClick={() => setActiveTab('knowledge')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === 'knowledge' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <CircuitBoard className="w-4 h-4" />
                База Знань
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'knowledge' ? (
          <div>
            <div className="flex justify-between items-center mb-4 md:hidden">
              <h2 className="text-xl font-bold text-white">База компонентів</h2>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-500/20"
              >
                <PlusCircle className="w-4 h-4" />
                Додати
              </button>
            </div>
            <HardwareTables />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Left Column: Controls */}
            <div className="lg:col-span-4 space-y-6">

              {/* Use Case Selection */}
              <div className="bg-surface rounded-2xl border border-gray-700 shadow-xl overflow-hidden">
                <div className="p-5 border-b border-gray-700/50 bg-gray-800/30">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-accent" />
                    1. Оберіть Призначення
                  </h2>
                </div>
                <div className="p-5 grid grid-cols-2 gap-3">
                  {(Object.keys(UseCase) as Array<keyof typeof UseCase>).map((uc) => (
                    <button
                      key={uc}
                      onClick={() => setSelectedUseCase(UseCase[uc])}
                      className={`relative group flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 ${selectedUseCase === UseCase[uc]
                        ? 'bg-primary/20 border-primary text-white shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                        : 'bg-dark/40 border-gray-700 text-gray-400 hover:border-gray-500 hover:bg-dark/60'
                        }`}
                    >
                      <div className={`mb-3 transition-transform duration-300 ${selectedUseCase === UseCase[uc] ? 'scale-110 text-primary' : 'text-gray-500 group-hover:text-gray-300'}`}>
                        {useCaseIcons[UseCase[uc]]}
                      </div>
                      <span className="text-xs font-semibold tracking-wide">{useCaseLabels[UseCase[uc]]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Slider */}
              <div className="bg-surface rounded-2xl border border-gray-700 shadow-xl overflow-hidden">
                <div className="p-5 border-b border-gray-700/50 bg-gray-800/30">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    2. Вкажіть Бюджет
                  </h2>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-sm font-medium text-gray-400">Ваш бюджет</span>
                    <span className="text-3xl font-bold text-green-400 tracking-tight">
                      {new Intl.NumberFormat('uk-UA').format(budget)} ₴
                    </span>
                  </div>
                  <div className="relative h-2 bg-gray-800 rounded-full mb-6">
                    <div
                      className="absolute h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                      style={{ width: `${budgetPercent}%` }}
                    ></div>
                    <input
                      type="range"
                      min={settings.minBudget}
                      max={settings.maxBudget}
                      step="1000"
                      value={budget}
                      onChange={handleBudgetChange}
                      className="absolute w-full h-full opacity-0 cursor-pointer"
                    />
                    <div
                      className="absolute w-6 h-6 bg-white border-4 border-emerald-500 rounded-full shadow-lg top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none transition-all"
                      style={{ left: `${budgetPercent}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between text-[10px] uppercase font-bold text-gray-600 tracking-wider">
                    <span>{settings.minBudget / 1000}k</span>
                    <span>{settings.maxBudget / 1000}k</span>
                  </div>

                  <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                    <p className="text-xs text-blue-300 leading-relaxed">
                      <span className="font-bold text-blue-200 block mb-1">Стратегія збірки:</span>
                      {selectedUseCase === UseCase.GAMING && "Пріоритет GPU. Процесор підбирається мінімально достатній для карти."}
                      {selectedUseCase === UseCase.WORKSTATION && "Пріоритет CPU. GPU береться початкова, апгрейд лише при топ процесорі."}
                      {selectedUseCase === UseCase.OFFICE && "Без відеокарти (iGPU). Бюджетні компоненти."}
                      {selectedUseCase === UseCase.HOME_MEDIA && "Без відеокарти. Акцент на тишу та енергоефективність (без High-End)."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Build Result */}
            <div className="lg:col-span-8">
              <div className="bg-surface rounded-2xl border border-gray-700 shadow-xl overflow-hidden min-h-[600px] flex flex-col">
                <div className="p-6 border-b border-gray-700/50 bg-gray-800/30 flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    3. Результат Конфігурації
                  </h2>
                  {buildResult?.success && (() => {
                    const badge = getStatusBadge(buildResult.status);
                    return (
                      <span className={`px-3 py-1 flex items-center gap-2 text-xs font-bold rounded-full border ${badge.color}`}>
                        {badge.icon}
                        {badge.text}
                      </span>
                    );
                  })()}
                </div>

                <div className="flex-grow p-6">
                  {!buildResult ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <p>Аналіз компонентів...</p>
                    </div>
                  ) : !buildResult.success ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                      <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                        <AlertCircle className="w-10 h-10 text-red-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Неможливо зібрати ПК</h3>
                      <p className="text-gray-400 max-w-md mx-auto mb-8">{buildResult.error}</p>
                      <button
                        onClick={() => setBudget(prev => Math.min(settings.maxBudget, prev + 5000))}
                        className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl transition-all font-medium shadow-lg shadow-red-900/20"
                      >
                        Збільшити бюджет (+5000 ₴)
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Stats Bar */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-dark/40 p-4 rounded-xl border border-gray-700/50 flex flex-col items-center justify-center">
                          <span className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Total Price</span>
                          <span className="text-2xl font-bold text-white">
                            {new Intl.NumberFormat('uk-UA').format(buildResult.build!.totalPrice)} <span className="text-sm text-gray-500">₴</span>
                          </span>
                        </div>
                        <div className="bg-dark/40 p-4 rounded-xl border border-gray-700/50 flex flex-col items-center justify-center">
                          <span className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Budget Usage</span>
                          <div className="flex items-end gap-2">
                            <span className={`text-2xl font-bold ${buildResult.build!.totalPrice > budget ? 'text-red-400' : 'text-emerald-400'}`}>
                              {Math.round((buildResult.build!.totalPrice / budget) * 100)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Component Cards */}
                      <div className="space-y-3">
                        <ComponentCard
                          component={buildResult.build!.cpu}
                          type="CPU"
                          isExcluded={exclusions.has('CPU')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('CPU') ? next.delete('CPU') : next.add('CPU');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('CPU')}
                        />
                        <ComponentCard
                          component={buildResult.build!.cooler}
                          type="Cooler"
                          isExcluded={exclusions.has('Cooler')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('Cooler') ? next.delete('Cooler') : next.add('Cooler');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('Cooler')}
                        />
                        {buildResult.build!.gpu && (
                          <ComponentCard
                            component={buildResult.build!.gpu}
                            type="GPU"
                            isExcluded={exclusions.has('GPU')}
                            onToggle={() => {
                              const next = new Set(exclusions);
                              next.has('GPU') ? next.delete('GPU') : next.add('GPU');
                              setExclusions(next);
                            }}
                            onReplace={() => setReplaceType('GPU')}
                          />
                        )}
                        <ComponentCard
                          component={buildResult.build!.motherboard}
                          type="Motherboard"
                          isExcluded={exclusions.has('Motherboard')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('Motherboard') ? next.delete('Motherboard') : next.add('Motherboard');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('Motherboard')}
                        />
                        <ComponentCard
                          component={buildResult.build!.ram}
                          type="RAM"
                          isExcluded={exclusions.has('RAM')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('RAM') ? next.delete('RAM') : next.add('RAM');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('RAM')}
                        />
                        <ComponentCard
                          component={buildResult.build!.storage}
                          type="Storage"
                          isExcluded={exclusions.has('Storage')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('Storage') ? next.delete('Storage') : next.add('Storage');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('Storage')}
                        />
                        <ComponentCard
                          component={buildResult.build!.psu}
                          type="PSU"
                          isExcluded={exclusions.has('PSU')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('PSU') ? next.delete('PSU') : next.add('PSU');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('PSU')}
                        />
                        <ComponentCard
                          component={buildResult.build!.pc_case}
                          type="Case"
                          isExcluded={exclusions.has('Case')}
                          onToggle={() => {
                            const next = new Set(exclusions);
                            next.has('Case') ? next.delete('Case') : next.add('Case');
                            setExclusions(next);
                          }}
                          onReplace={() => setReplaceType('Case')}
                        />
                      </div>

                      {/* Success Notes */}
                      <div className="mt-6 bg-emerald-900/10 border border-emerald-900/30 p-5 rounded-xl">
                        <h4 className="text-emerald-400 font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
                          <CheckCircle2 className="w-4 h-4" />
                          System Verified
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {buildResult.build!.notes.map((note, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-emerald-200/70">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                              {note}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Component Rendering Logic with Icons
const ComponentCard = ({
  component,
  type,
  isExcluded,
  onToggle,
  onReplace
}: {
  component: any,
  type: string,
  isExcluded?: boolean,
  onToggle?: () => void,
  onReplace?: () => void
}) => {

  const getIcon = (type: string) => {
    switch (type) {
      case 'CPU': return <Cpu size={32} />;
      case 'Cooler': return <Fan size={32} />;
      case 'GPU': return <Gamepad2 size={32} />;
      case 'Motherboard': return <CircuitBoard size={32} />;
      case 'RAM': return <Save size={32} />;
      case 'Storage': return <HardDrive size={32} />;
      case 'PSU': return <Zap size={32} />;
      case 'Case': return <Box size={32} />;
      default: return <Server size={32} />;
    }
  };

  const getGradient = (type: string) => {
    switch (type) {
      case 'CPU': return 'from-blue-600 to-blue-400';
      case 'Cooler': return 'from-cyan-600 to-cyan-400';
      case 'GPU': return 'from-purple-600 to-purple-400';
      case 'Motherboard': return 'from-teal-600 to-teal-400';
      case 'RAM': return 'from-amber-600 to-amber-400';
      case 'Storage': return 'from-indigo-600 to-indigo-400';
      case 'PSU': return 'from-yellow-600 to-yellow-400';
      case 'Case': return 'from-slate-600 to-slate-400';
      default: return 'from-gray-600 to-gray-400';
    }
  };

  const getDetails = () => {
    switch (type) {
      case 'CPU':
        return `${component.tdp}W TDP / ${component.socket} / Video: ${component.integrated_graphics ? 'Yes' : 'No'}`;
      case 'Cooler':
        return `Max TDP: ${component.max_tdp}W / Noise: ${component.noise_level_db}dB`;
      case 'GPU':
        return `${component.vram_gb}GB VRAM / ${component.length_mm}mm`;
      case 'Motherboard':
        return `${component.socket} / ${component.chipset} / ${component.ram_type}`;
      case 'RAM':
        return `${component.capacity_gb}GB ${component.memory_type} / ${component.speed_mhz}MHz`;
      case 'Storage':
        return `${component.capacity_gb}GB ${component.drive_type} / ${component.read_speed_mb}MB/s`;
      case 'PSU':
        return `${component.wattage}W / ${component.certification}`;
      case 'Case':
        return `Max GPU: ${component.max_gpu_length_mm}mm`;
      default: return '';
    }
  };

  return (
    <div className={`group flex items-center gap-4 bg-dark/30 p-3 rounded-xl border transition-all duration-300 ${isExcluded ? 'opacity-40 grayscale border-dashed border-gray-600' : 'border-gray-700/50 hover:border-gray-500/50 hover:bg-dark/50'}`}>
      {/* Icon Box */}
      <div className={`w-14 h-14 rounded-lg flex items-center justify-center text-white shadow-lg bg-gradient-to-br ${getGradient(type)} group-hover:scale-105 transition-transform duration-300`}>
        {getIcon(type)}
      </div>

      {/* Content */}
      <div className="flex-grow min-w-0">
        <div className="flex justify-between items-start mb-0.5">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{type}</span>
          <span className={`text-sm font-bold whitespace-nowrap ${isExcluded ? 'text-gray-500 line-through' : 'text-green-400'}`}>
            {new Intl.NumberFormat('uk-UA').format(component.price)} ₴
          </span>
        </div>
        <h4 className="text-sm font-semibold text-white truncate pr-2">{component.brand} {component.model}</h4>
        <div className="text-xs text-gray-400 mt-1 truncate">
          {isExcluded ? 'Компонент ігнорується (вже є в наявності)' : getDetails()}
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={onReplace}
          className="p-2 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/10 transition-colors"
          title="Замінити цей компонент іншим"
        >
          <RefreshCcw className="w-4 h-4" />
        </button>
        <button
          onClick={onToggle}
          className={`p-2 rounded-lg transition-colors ${isExcluded ? 'text-emerald-400 hover:bg-emerald-400/10' : 'text-gray-400 hover:bg-white/10'}`}
          title={isExcluded ? "Включити у збірку" : "Виключити (вже маю цей компонент)"}
        >
          {isExcluded ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default App;