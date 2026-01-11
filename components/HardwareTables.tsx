import React, { useState, useMemo } from 'react';
import { Trash2, Search, X, Filter, SlidersHorizontal } from 'lucide-react';
import { useHardware } from '../context/HardwareContext';

const TableSection = ({ title, type, data, columns }: { title: string, type: string, data: any[], columns: { key: string, label: string }[] }) => {
  const { deleteComponent } = useHardware();

  return (
    <div className="mb-8 bg-surface rounded-xl overflow-hidden border border-gray-700 shadow-lg">
      <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-700">
        <h3 className="text-xl font-bold text-accent flex items-center gap-2">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-gray-900/50 uppercase text-xs text-gray-400 font-semibold tracking-wider">
            <tr>
              {columns.map(col => <th key={col.key} className="px-6 py-4">{col.label}</th>)}
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/50">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-700/30 transition-colors group">
                {columns.map(col => (
                  <td key={col.key} className="px-6 py-4 whitespace-nowrap">
                    {col.key === 'price' ? (
                      <span className="text-green-400 font-medium">{item[col.key]} ₴</span>
                    ) : typeof item[col.key] === 'boolean' ? (
                      item[col.key] ? <span className="text-blue-400">Yes</span> : <span className="text-gray-500">No</span>
                    ) : Array.isArray(item[col.key]) ? (
                      item[col.key].join(', ')
                    ) : (
                      item[col.key]
                    )}
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => {
                      if (confirm(`Видалити ${item.brand} ${item.model}?`)) {
                        deleteComponent(type, item.id);
                      }
                    }}
                    className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-50 group-hover:opacity-100"
                    title="Видалити"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const RulesSection = () => (
  <div className="mb-8 bg-surface p-6 rounded-xl border border-gray-700 shadow-lg">
    <h3 className="text-xl font-bold text-accent mb-4">Правила Експертної Системи (Compatibility Rules)</h3>
    <ul className="space-y-3 text-gray-300 font-mono text-sm">
      <li className="flex items-start gap-2">
        <span className="text-yellow-400 font-bold">IF</span>
        <span>CPU.socket == Motherboard.socket == Cooler.supported_sockets</span>
        <span className="text-green-400 font-bold">THEN</span>
        <span>Compatible</span>
      </li>
      <li className="flex items-start gap-2">
        <span className="text-yellow-400 font-bold">IF</span>
        <span>Cooler.max_tdp &gt;= CPU.tdp</span>
        <span className="text-green-400 font-bold">THEN</span>
        <span>Cooling Sufficient</span>
      </li>
      <li className="flex items-start gap-2">
        <span className="text-yellow-400 font-bold">IF</span>
        <span>Motherboard.ram_type == RAM.memory_type</span>
        <span className="text-green-400 font-bold">THEN</span>
        <span>Compatible</span>
      </li>
      <li className="flex items-start gap-2">
        <span className="text-yellow-400 font-bold">IF</span>
        <span>PSU.wattage &gt;= (CPU.tdp + GPU.tdp + 70) * 1.4</span>
        <span className="text-green-400 font-bold">THEN</span>
        <span>Power Sufficient</span>
      </li>
    </ul>
  </div>
);

export const HardwareTables: React.FC = () => {
  const { cpus, gpus, motherboards, ramModules, storageDrives, psus, cases, coolers } = useHardware();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const allData = useMemo(() => [
    ...cpus, ...gpus, ...motherboards, ...ramModules, ...storageDrives, ...psus, ...cases, ...coolers
  ], [cpus, gpus, motherboards, ramModules, storageDrives, psus, cases, coolers]);

  const brands = useMemo(() => {
    const b = new Set<string>();
    allData.forEach(item => b.add(item.brand));
    return ['All', ...Array.from(b).sort()];
  }, [allData]);

  const filterData = (data: any[]) => {
    return data.filter(item => {
      const matchesSearch = !searchTerm ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.model.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBrand = selectedBrand === 'All' || item.brand === selectedBrand;
      const matchesMin = !minPrice || item.price >= Number(minPrice);
      const matchesMax = !maxPrice || item.price <= Number(maxPrice);

      return matchesSearch && matchesBrand && matchesMin && matchesMax;
    });
  };

  const hasActiveFilters = searchTerm || selectedBrand !== 'All' || minPrice || maxPrice;

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div className="p-4 animate-fadeIn">
      <div className="mb-8 bg-surface rounded-2xl border border-gray-700 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-gray-700/50 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">База компонентів</h2>
            <p className="text-gray-400 text-sm">Керуйте вашою базою даних та перевіряйте правила сумісності</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-grow md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-10 py-2.5 bg-dark border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="Шукати бренд або модель..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2.5 rounded-xl border transition-all flex items-center gap-2 ${showFilters ? 'bg-primary border-primary text-white' : 'bg-dark border-gray-600 text-gray-400 hover:text-white'}`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden md:inline">Фільтри</span>
            </button>
          </div>
        </div>

        {(showFilters || hasActiveFilters) && (
          <div className="p-6 bg-gray-800/20 grid grid-cols-1 md:grid-cols-4 gap-4 animate-slideDown border-b border-gray-700/50">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Бренд</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-dark border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none cursor-pointer"
              >
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Мін. Ціна</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="0"
                className="w-full bg-dark border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Макс. Ціна</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Будь-яка"
                className="w-full bg-dark border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="w-full py-2 px-4 bg-red-900/20 border border-red-800/50 text-red-400 hover:bg-red-900/40 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2"
              >
                <X className="w-4 h-4" /> Скинути
              </button>
            </div>
          </div>
        )}
      </div>

      <RulesSection />

      <TableSection
        title="CPU Database"
        type="CPU"
        data={filterData(cpus)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'socket', label: 'Socket' },
          { key: 'tdp', label: 'TDP (W)' },
          { key: 'integrated_graphics', label: 'iGPU' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="Cooling Systems"
        type="Cooler"
        data={filterData(coolers)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'max_tdp', label: 'Max TDP (W)' },
          { key: 'noise_level_db', label: 'Noise (dB)' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="GPU Database"
        type="GPU"
        data={filterData(gpus)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'vram_gb', label: 'VRAM (GB)' },
          { key: 'tdp', label: 'TDP (W)' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="Motherboard Database"
        type="Motherboard"
        data={filterData(motherboards)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'socket', label: 'Socket' },
          { key: 'ram_type', label: 'RAM Type' },
          { key: 'form_factor', label: 'Form Factor' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="RAM Database"
        type="RAM"
        data={filterData(ramModules)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'memory_type', label: 'Type' },
          { key: 'capacity_gb', label: 'Capacity (GB)' },
          { key: 'speed_mhz', label: 'Speed (MHz)' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="Storage Database"
        type="Storage"
        data={filterData(storageDrives)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'drive_type', label: 'Type' },
          { key: 'capacity_gb', label: 'Capacity (GB)' },
          { key: 'read_speed_mb', label: 'Speed (MB/s)' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="Power Supplies"
        type="PSU"
        data={filterData(psus)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'wattage', label: 'Wattage (W)' },
          { key: 'certification', label: '80+ Cert' },
          { key: 'modular', label: 'Modular' },
          { key: 'price', label: 'Price' }
        ]}
      />

      <TableSection
        title="PC Cases"
        type="Case"
        data={filterData(cases)}
        columns={[
          { key: 'brand', label: 'Brand' },
          { key: 'model', label: 'Model' },
          { key: 'max_gpu_length_mm', label: 'Max GPU (mm)' },
          { key: 'price', label: 'Price' }
        ]}
      />
    </div>
  );
};