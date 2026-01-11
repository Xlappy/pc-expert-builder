import React, { useState } from 'react';
import { X, Save, Plus } from 'lucide-react';
import { useHardware } from '../context/HardwareContext';

interface AddComponentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COMPONENT_TYPES = ['CPU', 'GPU', 'Motherboard', 'RAM', 'Storage', 'PSU', 'Case', 'Cooler'];

export const AddComponentModal: React.FC<AddComponentModalProps> = ({ isOpen, onClose }) => {
  const { addComponent } = useHardware();
  const [selectedType, setSelectedType] = useState('CPU');
  
  const [formData, setFormData] = useState<any>({
    brand: '', model: '', price: 0, image: 'default_icon',
    
    // CPU
    socket: 'LGA1700', cores: 6, threads: 12, base_clock: 3.5, tdp: 65, integrated_graphics: false,
    
    // GPU
    vram_gb: 8, length_mm: 200, benchmark_score: 100,
    
    // Motherboard
    chipset: 'B760', form_factor: 'ATX', ram_type: 'DDR4', max_ram_gb: 64,
    
    // RAM
    memory_type: 'DDR4', capacity_gb: 16, modules: 2, speed_mhz: 3200,
    
    // Storage
    drive_type: 'SSD NVMe', read_speed_mb: 3500,
    
    // PSU
    wattage: 650, certification: '80+ Bronze', modular: false,
    
    // Case
    max_gpu_length_mm: 300, form_factor_support: ['ATX', 'mATX'],
    
    // Cooler
    supported_sockets: ['LGA1700', 'AM4', 'AM5'], max_tdp: 150, noise_level_db: 25
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
       const checked = (e.target as HTMLInputElement).checked;
       setFormData({ ...formData, [name]: checked });
    } else {
       const val = type === 'number' ? Number(value) : value;
       setFormData({ ...formData, [name]: val });
    }
  };

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
      const currentArray = formData[field] || [];
      if (checked) {
          setFormData({ ...formData, [field]: [...currentArray, value] });
      } else {
          setFormData({ ...formData, [field]: currentArray.filter((item: string) => item !== value) });
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = { ...formData, type: selectedType };
    addComponent(selectedType, finalData);
    onClose();
  };

  const renderFields = () => {
    return (
      <div className="grid grid-cols-2 gap-4">
        {/* Common Fields */}
        <div className="col-span-1">
          <label className="text-xs text-gray-400 block mb-1">Brand</label>
          <input name="brand" value={formData.brand} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white focus:border-primary outline-none" placeholder="e.g. Intel" required />
        </div>
        <div className="col-span-1">
          <label className="text-xs text-gray-400 block mb-1">Model</label>
          <input name="model" value={formData.model} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white focus:border-primary outline-none" placeholder="e.g. Core i5-13400" required />
        </div>
        <div className="col-span-2">
          <label className="text-xs text-gray-400 block mb-1">Price (₴)</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-green-400 font-bold focus:border-primary outline-none" required />
        </div>

        <div className="col-span-2 my-2 h-px bg-gray-700/50"></div>

        {/* Dynamic Fields based on Type */}
        {selectedType === 'CPU' && (
          <>
            <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">Socket</label>
               <select name="socket" value={formData.socket} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none focus:border-primary">
                 <option value="LGA1700">LGA1700</option><option value="AM4">AM4</option><option value="AM5">AM5</option>
               </select>
            </div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Cores / Threads</label>
              <div className="flex gap-2">
                <input type="number" name="cores" value={formData.cores} onChange={handleChange} className="w-1/2 bg-dark border border-gray-600 rounded p-2 text-white" placeholder="C" />
                <input type="number" name="threads" value={formData.threads} onChange={handleChange} className="w-1/2 bg-dark border border-gray-600 rounded p-2 text-white" placeholder="T" />
              </div>
            </div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">TDP (W)</label><input type="number" name="tdp" value={formData.tdp} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Base Clock (GHz)</label><input type="number" step="0.1" name="base_clock" value={formData.base_clock} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-2 flex items-center pt-2">
              <input type="checkbox" id="igpu" name="integrated_graphics" checked={formData.integrated_graphics} onChange={handleChange} className="mr-2 w-4 h-4 accent-primary" />
              <label htmlFor="igpu" className="text-sm text-gray-300 select-none cursor-pointer">Integrated Graphics</label>
            </div>
          </>
        )}

        {selectedType === 'GPU' && (
          <>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">VRAM (GB)</label><input type="number" name="vram_gb" value={formData.vram_gb} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">TDP (Watts)</label><input type="number" name="tdp" value={formData.tdp} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Length (mm)</label><input type="number" name="length_mm" value={formData.length_mm} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Benchmark Score</label><input type="number" name="benchmark_score" value={formData.benchmark_score} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
          </>
        )}

        {selectedType === 'Motherboard' && (
          <>
            <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">Socket</label>
               <select name="socket" value={formData.socket} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none">
                 <option value="LGA1700">LGA1700</option><option value="AM4">AM4</option><option value="AM5">AM5</option>
               </select>
            </div>
            <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">RAM Type</label>
               <select name="ram_type" value={formData.ram_type} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none">
                 <option value="DDR4">DDR4</option><option value="DDR5">DDR5</option>
               </select>
            </div>
            <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">Form Factor</label>
               <select name="form_factor" value={formData.form_factor} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none">
                 <option value="ATX">ATX</option><option value="mATX">mATX</option><option value="ITX">ITX</option>
               </select>
            </div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Chipset</label><input name="chipset" value={formData.chipset} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Max RAM (GB)</label><input type="number" name="max_ram_gb" value={formData.max_ram_gb} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
          </>
        )}

        {selectedType === 'RAM' && (
          <>
             <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">Type</label>
               <select name="memory_type" value={formData.memory_type} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none">
                 <option value="DDR4">DDR4</option><option value="DDR5">DDR5</option>
               </select>
            </div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Capacity (GB)</label><input type="number" name="capacity_gb" value={formData.capacity_gb} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Modules</label><input type="number" name="modules" value={formData.modules} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Speed (MHz)</label><input type="number" name="speed_mhz" value={formData.speed_mhz} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
          </>
        )}

        {selectedType === 'Storage' && (
          <>
             <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">Type</label>
               <select name="drive_type" value={formData.drive_type} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none">
                 <option value="SSD NVMe">SSD NVMe</option><option value="SSD SATA">SSD SATA</option><option value="HDD">HDD</option>
               </select>
            </div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Capacity (GB)</label><input type="number" name="capacity_gb" value={formData.capacity_gb} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Read Speed (MB/s)</label><input type="number" name="read_speed_mb" value={formData.read_speed_mb} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
          </>
        )}

        {selectedType === 'PSU' && (
          <>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Wattage (W)</label><input type="number" name="wattage" value={formData.wattage} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1">
               <label className="text-xs text-gray-400 block mb-1">Certification</label>
               <select name="certification" value={formData.certification} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white outline-none">
                 <option value="None">None</option><option value="80+ Bronze">80+ Bronze</option><option value="80+ Gold">80+ Gold</option><option value="80+ Platinum">80+ Platinum</option>
               </select>
            </div>
            <div className="col-span-2 flex items-center pt-2">
              <input type="checkbox" id="modular" name="modular" checked={formData.modular} onChange={handleChange} className="mr-2 w-4 h-4 accent-primary" />
              <label htmlFor="modular" className="text-sm text-gray-300 select-none cursor-pointer">Modular Cables</label>
            </div>
          </>
        )}

        {selectedType === 'Cooler' && (
          <>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Max TDP (W)</label><input type="number" name="max_tdp" value={formData.max_tdp} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Noise (dB)</label><input type="number" name="noise_level_db" value={formData.noise_level_db} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-2 mt-2">
              <label className="text-xs text-gray-400 block mb-1">Supported Sockets</label>
              <div className="flex gap-4 p-2 bg-gray-900/50 rounded border border-gray-700">
                {['LGA1700', 'AM4', 'AM5'].map(socket => (
                    <label key={socket} className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer select-none hover:text-white">
                        <input 
                            type="checkbox" 
                            className="accent-primary"
                            checked={formData.supported_sockets?.includes(socket)} 
                            onChange={(e) => handleArrayChange('supported_sockets', socket, e.target.checked)} 
                        />
                        {socket}
                    </label>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedType === 'Case' && (
          <>
            <div className="col-span-1"><label className="text-xs text-gray-400 block mb-1">Max GPU Len (mm)</label><input type="number" name="max_gpu_length_mm" value={formData.max_gpu_length_mm} onChange={handleChange} className="w-full bg-dark border border-gray-600 rounded p-2 text-white" /></div>
            <div className="col-span-2 mt-2">
              <label className="text-xs text-gray-400 block mb-1">Form Factor Support</label>
               <div className="flex gap-4 p-2 bg-gray-900/50 rounded border border-gray-700">
                {['ATX', 'mATX', 'ITX'].map(ff => (
                    <label key={ff} className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer select-none hover:text-white">
                        <input 
                            type="checkbox" 
                            className="accent-primary"
                            checked={formData.form_factor_support?.includes(ff)} 
                            onChange={(e) => handleArrayChange('form_factor_support', ff, e.target.checked)} 
                        />
                        {ff}
                    </label>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-surface border border-gray-600 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center shrink-0">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" /> Add New Component
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body (Scrollable) */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
            <div className="mb-6">
                <label className="block text-sm font-bold text-gray-300 mb-2">Component Type</label>
                <div className="flex flex-wrap gap-2">
                    {COMPONENT_TYPES.map(type => (
                        <button 
                            key={type}
                            onClick={() => setSelectedType(type)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selectedType === type ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                {renderFields()}
                
                <button type="submit" className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2">
                    <Save className="w-4 h-4" /> Save to Database
                </button>
            </form>
        </div>

      </div>
    </div>
  );
};