export enum UseCase {
  GAMING = 'GAMING',
  WORKSTATION = 'WORKSTATION',
  OFFICE = 'OFFICE',
  HOME_MEDIA = 'HOME_MEDIA'
}

// --- Interfaces (Типи даних для БД) ---

export interface Component {
  id: string;
  model: string;
  price: number;
  brand: string;
  image: string; // URL або назва заглушки
}

export interface CPU extends Component {
  type: 'CPU';
  socket: 'LGA1700' | 'AM4' | 'AM5';
  cores: number;
  threads: number;
  base_clock: number; // GHz
  tdp: number; // Watts (для розрахунку БЖ та охолодження)
  integrated_graphics: boolean;
}

export interface GPU extends Component {
  type: 'GPU';
  vram_gb: number;
  tdp: number; // Реальне енергоспоживання (Watts) замість рекомендованого БЖ
  length_mm: number; // Для перевірки корпусу
  benchmark_score: number; // Умовні бали продуктивності
}

export interface Motherboard extends Component {
  type: 'Motherboard';
  socket: 'LGA1700' | 'AM4' | 'AM5';
  chipset: string;
  form_factor: 'ATX' | 'mATX' | 'ITX';
  ram_type: 'DDR4' | 'DDR5';
  max_ram_gb: number;
}

export interface RAM extends Component {
  type: 'RAM';
  memory_type: 'DDR4' | 'DDR5';
  capacity_gb: number; // Загальний об'єм (напр. 16, 32)
  modules: number; // Кількість планок (напр. 2)
  speed_mhz: number;
}

export interface Storage extends Component {
  type: 'Storage';
  drive_type: 'SSD SATA' | 'SSD NVMe' | 'HDD';
  capacity_gb: number;
  read_speed_mb: number;
}

export interface Cooler extends Component {
  type: 'Cooler';
  supported_sockets: ('LGA1700' | 'AM4' | 'AM5')[];
  max_tdp: number; // Максимальне розсіювання тепла (Вт)
  noise_level_db: number;
}

export interface PSU extends Component {
  type: 'PSU';
  wattage: number; // Потужність
  certification: 'None' | '80+ Bronze' | '80+ Gold' | '80+ Platinum';
  modular: boolean;
}

export interface Case extends Component {
  type: 'Case';
  form_factor_support: ('ATX' | 'mATX' | 'ITX')[];
  max_gpu_length_mm: number;
}

// Result of the build process
export interface PCBuild {
  cpu: CPU;
  cooler: Cooler;
  gpu: GPU | null;
  motherboard: Motherboard;
  ram: RAM;
  storage: Storage;
  psu: PSU;
  pc_case: Case;
  totalPrice: number;
  notes: string[];
}