import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import Database from 'better-sqlite3';

const app = express();
const db = new Database('inventory.db');

// --- PRE-LAUNCH CHECKLIST: SECURITY ---
app.use(helmet()); // Sets secure HTTP headers
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' })); // Strict CORS
app.use(express.json()); // Input parsing

// API Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: 'Too many requests, please try again later.',
});
app.use('/api', limiter);

// --- PART B: DATABASE SCHEMA & OPTIMIZATION ---
db.exec(`
  CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    city TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    supplier_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK(quantity >= 0),
    price REAL NOT NULL CHECK(price > 0),
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
  );

  -- OPTIMIZATION REQUIREMENT: Index for faster queries on large datasets
  CREATE INDEX IF NOT EXISTS idx_supplier ON inventory(supplier_id);
`);

// --- AUTO-SEED DATA (15 Records) ---
const existingInventory = db.prepare('SELECT COUNT(*) as count FROM inventory').get() as { count: number };
if (existingInventory.count === 0) {
  console.log('Seeding initial database...');
  
  // Insert Suppliers
  const insertSupplier = db.prepare('INSERT INTO suppliers (name, city) VALUES (?, ?)');
  insertSupplier.run('TechSource', 'San Francisco');
  insertSupplier.run('OfficePlus', 'New York');
  insertSupplier.run('FurnishHub', 'Chicago');

  // Insert Inventory
  const insertInv = db.prepare('INSERT INTO inventory (supplier_id, product_name, category, quantity, price) VALUES (?, ?, ?, ?, ?)');
  const seedData = [
    [1, 'Wireless Mouse', 'Electronics', 150, 25.50],
    [1, 'Mechanical Keyboard', 'Electronics', 80, 75.00],
    [1, 'USB-C Hub', 'Electronics', 200, 45.00],
    [1, '1080p Monitor', 'Electronics', 40, 120.00],
    [1, 'Bluetooth Earbuds', 'Electronics', 100, 60.00],
    [2, 'Ergonomic Chair', 'Furniture', 25, 150.00],
    [2, 'Standing Desk', 'Furniture', 15, 299.99],
    [2, 'Filing Cabinet', 'Furniture', 10, 85.00],
    [2, 'Desk Lamp', 'Electronics', 45, 30.00],
    [2, 'Whiteboard', 'Stationery', 30, 40.00],
    [3, 'Notebook Bundle', 'Stationery', 300, 12.00],
    [3, 'Gel Pens (Pack of 10)', 'Stationery', 500, 8.50],
    [3, 'Sticky Notes', 'Stationery', 400, 5.00],
    [3, 'Stapler', 'Stationery', 120, 15.00],
    [3, 'Paper Shredder', 'Electronics', 20, 89.00]
  ];
  
  const insertMany = db.transaction((items) => {
    for (const item of items) insertInv.run(...item);
  });
  insertMany(seedData);
}

// --- PART B: ENDPOINTS ---

// POST /supplier
app.post('/api/supplier', (req: Request, res: Response) => {
  const { name, city } = req.body;
  if (!name || !city) return res.status(400).json({ error: 'Name and city required' });
  
  const stmt = db.prepare('INSERT INTO suppliers (name, city) VALUES (?, ?)');
  const info = stmt.run(name, city);
  res.status(201).json({ id: info.lastInsertRowid, name, city });
});

// POST /inventory
app.post('/api/inventory', (req: Request, res: Response) => {
  const { supplier_id, product_name, category, quantity, price } = req.body;
  
  // Validation
  if (quantity < 0) return res.status(400).json({ error: 'Quantity must be >= 0' });
  if (price <= 0) return res.status(400).json({ error: 'Price must be > 0' });

  const supplierCheck = db.prepare('SELECT id FROM suppliers WHERE id = ?').get(supplier_id);
  if (!supplierCheck) return res.status(400).json({ error: 'Invalid supplier_id' });

  const stmt = db.prepare(`
    INSERT INTO inventory (supplier_id, product_name, category, quantity, price) 
    VALUES (?, ?, ?, ?, ?)
  `);
  const info = stmt.run(supplier_id, product_name, category, quantity, price);
  res.status(201).json({ id: info.lastInsertRowid, product_name });
});

// GET /inventory (Grouped Query per Part B)
app.get('/api/inventory/grouped', (req: Request, res: Response) => {
  const stmt = db.prepare(`
    SELECT s.id, s.name, SUM(i.quantity * i.price) AS total_inventory_value
    FROM suppliers s
    JOIN inventory i ON s.id = i.supplier_id
    GROUP BY s.id, s.name
    ORDER BY total_inventory_value DESC;
  `);
  res.json(stmt.all());
});

// --- PART A: SEARCH API ---
app.get('/api/search', (req: Request, res: Response) => {
  const { q, category, minPrice, maxPrice } = req.query;
  
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ error: 'Invalid price range' });
  }

  let query = 'SELECT * FROM inventory WHERE 1=1';
  const params: any[] = [];

  if (q) {
    query += ' AND LOWER(product_name) LIKE ?';
    params.push(`%${(q as string).toLowerCase()}%`);
  }
  if (category) {
    query += ' AND LOWER(category) = ?';
    params.push((category as string).toLowerCase());
  }
  if (minPrice) {
    query += ' AND price >= ?';
    params.push(Number(minPrice));
  }
  if (maxPrice) {
    query += ' AND price <= ?';
    params.push(Number(maxPrice));
  }

  const stmt = db.prepare(query);
  const results = stmt.all(...params);
  res.json(results);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running securely on port ${PORT}`));