import express from 'express';
import Database from 'better-sqlite3';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const dbPath = path.resolve(__dirname, '../data/hardware.db');
const db = new Database(dbPath);

app.get('/api/components', (req, res) => {
    const { type, search, minPrice, maxPrice, brand } = req.query;
    let query = 'SELECT * FROM components';
    const params = [];
    const conditions = [];

    if (type) {
        conditions.push('type = ?');
        params.push(type);
    }

    if (brand) {
        conditions.push('brand = ?');
        params.push(brand);
    }

    if (search) {
        conditions.push('(brand LIKE ? OR model LIKE ?)');
        params.push(`%${search}%`, `%${search}%`);
    }

    if (minPrice) {
        conditions.push('price >= ?');
        params.push(Number(minPrice));
    }

    if (maxPrice) {
        conditions.push('price <= ?');
        params.push(Number(maxPrice));
    }

    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }

    const rows = db.prepare(query).all(...params);

    // Parse the details JSON string back into an object
    const result = rows.map(row => ({
        id: row.id,
        type: row.type,
        brand: row.brand,
        model: row.model,
        price: row.price,
        image: row.image,
        ...JSON.parse(row.details || '{}')
    }));

    res.json(result);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
