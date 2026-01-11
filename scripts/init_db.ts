import Database from 'better-sqlite3';
import { CPUs, GPUs, Motherboards, RAMModules, Coolers, StorageDrives, PSUs, Cases } from '../data/hardware_database.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, '../data/hardware.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

// Create tables
db.prepare(`CREATE TABLE IF NOT EXISTS components (
  id TEXT PRIMARY KEY,
  type TEXT,
  brand TEXT,
  model TEXT,
  price REAL,
  image TEXT,
  details TEXT -- JSON string for component-specific fields
)`).run();

function insertComponents(components: any[], type: string) {
    const insert = db.prepare('INSERT OR REPLACE INTO components (id, type, brand, model, price, image, details) VALUES (?, ?, ?, ?, ?, ?, ?)');

    for (const component of components) {
        const { id, brand, model, price, image, ...details } = component;
        insert.run(id, type, brand, model, price, image, JSON.stringify(details));
    }
}

console.log('Initializing database...');
db.transaction(() => {
    insertComponents(CPUs, 'CPU');
    insertComponents(GPUs, 'GPU');
    insertComponents(Motherboards, 'Motherboard');
    insertComponents(RAMModules, 'RAM');
    insertComponents(Coolers, 'Cooler');
    insertComponents(StorageDrives, 'Storage');
    insertComponents(PSUs, 'PSU');
    insertComponents(Cases, 'Case');
})();

console.log('Database initialized successfully at:', dbPath);
db.close();
