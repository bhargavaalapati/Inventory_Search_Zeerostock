# Zeerostock Inventory Management System

A full-stack application built for Zeerostock buyers and suppliers. This monorepo satisfies the requirements for both **Part A (Search API + UI)** and **Part B (Database + APIs)**.

## 🚀 Live Demo & Links

- **Frontend URL: https://inventory-search-zeerostock.vercel.app/**
- **Backend URL: https://zeerostock-api.onrender.com/api/**
- **Screen Recording: https://www.loom.com/share/e3542a5af94843e5b8d3859ab727db17**

---

## 🛠 Tech Stack

**Frontend:**

- React (Vite)
- TypeScript
- Styled-Components (CSS-in-JS)
- Lucide React (Icons)
- Native `fetch` API (chosen over Axios for security compliance following the March 2026 Axios supply chain attack)

**Backend:**

- Node.js & Express
- TypeScript
- SQLite (`better-sqlite3`)
- Security: `helmet`, `cors`, `express-rate-limit`

---

## ✨ Features Implemented

### Part A: Search & Filtering

- **Case-Insensitive Search:** Buyers can search by partial product names.
- **Combined Filtering:** Users can filter by Name, Category, Minimum Price, and Maximum Price simultaneously.
- **Graceful Error Handling:** Invalid price ranges (e.g., Min > Max) return clear 400 errors and UI alerts.
- **Empty States:** Clear UI feedback when no inventory matches the criteria.

### Part B: Database & APIs

- **Relational Data Modeling:** 1-to-Many relationship between Suppliers and Inventory.
- **Data Validation:** Strict constraints ensuring `quantity >= 0`, `price > 0`, and valid `supplier_id` relationships.
- **Grouped Query:** Includes a SQL query that groups inventory by supplier and sorts by the total value `SUM(quantity * price)`.
- **Auto-Seeding:** The database automatically populates with 15 realistic B2B records upon initialization for easy testing.

---

## ⚙️ Architecture & Logic Explanations

### 1. Database Choice (SQL)

I chose a relational SQL database (SQLite) because the data has strict, structured relationships (One Supplier -> Many Inventory Items). SQL foreign keys natively enforce these relationships, ensuring data integrity without requiring manual application-layer checks.

### 2. Search Logic

The `/api/search` endpoint dynamically constructs a SQL query based on the presence of query parameters. It uses strict parameter binding (`?`) for all user inputs to prevent SQL Injection. String matches are cast to `LOWER()` to ensure case-insensitivity.

### 3. Performance Optimization (For Large Datasets)

To ensure the system scales with millions of inventory records:

1. **Indexing:** I implemented an index on the foreign key (`CREATE INDEX idx_supplier ON inventory(supplier_id);`). For a fully scaled production app, I would add a composite index on `(category, price)`.
2. **Pagination:** I would implement `LIMIT` and `OFFSET` in the SQL query and add infinite scrolling or pagination on the frontend to prevent overwhelming the browser memory.

---

## 💻 How to Run Locally

1. **Clone the repository:**

   ```bash
   git clone [https://github.com/your-username/zeerostock-assignment.git](https://github.com/your-username/zeerostock-assignment.git)
   cd zeerostock-assignment
   ```

2. **Start the Backend:**

   ```bash
   cd backend
   npm install
   npm run dev
   ```

   _The backend will run on http://localhost:3000 and auto-seed the SQLite database._

3. **Start the Frontend:**
   Open a new terminal window:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   _The frontend will run on http://localhost:5173._

---

## 📸 Screenshots

<img width="1919" height="974" alt="image" src="https://github.com/user-attachments/assets/4c84961e-cbff-42f2-97e4-c87d98593b42" />

----
<img width="1410" height="974" alt="image" src="https://github.com/user-attachments/assets/867de7fe-c751-4138-8eed-fa67bdbf6c41" />

-----
<img width="1411" height="982" alt="image" src="https://github.com/user-attachments/assets/3c0e7ab0-d205-4b51-8f1e-df089fd37cfa" />

----
<img width="1694" height="419" alt="image" src="https://github.com/user-attachments/assets/0d2bed69-c1b5-48b4-84ef-2df6a87f0f89" />

```

```
