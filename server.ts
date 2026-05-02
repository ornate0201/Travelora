import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import cors from "cors";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("travelora.db");
const JWT_SECRET = process.env.JWT_SECRET || "travelora-secret-key-123";

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Asia' or 'Bangladesh'
    price REAL NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    image TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed Admin if not exists
const adminCount = db.prepare("SELECT count(*) as count FROM admins").get() as { count: number };
if (adminCount.count === 0) {
  const hashedPassword = bcrypt.hashSync(process.env.ADMIN_PASSWORD || "admin123", 10);
  db.prepare("INSERT INTO admins (email, password) VALUES (?, ?)").run("admin@travelora.com", hashedPassword);
}

// Seed Packages if not exists
const packageCount = db.prepare("SELECT count(*) as count FROM packages").get() as { count: number };
if (packageCount.count === 0) {
  const initialPackages = [
    {
      title: "Luxury Bali Escape",
      location: "Bali, Indonesia",
      category: "Asia",
      price: 1299,
      short_description: "Experience the magic of Bali with private villas and sunset beach tours.",
      full_description: "Discover the island of gods. This 5-day escape includes luxury beachfront accommodation in Seminyak, a private tour of Ubud's rice terraces, and a spiritual sunset visit to Tanah Lot temple. Perfect for couples or solo travelers looking for refined serenity.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Majestic Sajek Valley",
      location: "Rangamati, Bangladesh",
      category: "Bangladesh",
      price: 450,
      short_description: "Wake up above the clouds in the queen of hills, Sajek Valley.",
      full_description: "Journey to the top of the hills. Stay at the most premium eco-resorts with views that stretch to the horizon. Experience the tribal culture, visit Konglak Hill, and witness the most beautiful sunrises in the country. Our all-inclusive package covers transport, lodging, and traditional meals.",
      image: "https://images.unsplash.com/photo-1623492701902-47dc207df5dc?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Metropolitan Tokyo Tour",
      location: "Tokyo, Japan",
      category: "Asia",
      price: 2499,
      short_description: "A perfect blend of traditional culture and futuristic innovation in Tokyo.",
      full_description: "Explore the pulsing heart of Japan. From the quiet gardens of Meiji Jingu to the neon lights of Shinjuku, this 7-day tour covers every aspect of Tokyo. Experience authentic Tsukiji breakfast, a tea ceremony in Ginza, and a high-speed day trip to see Mt. Fuji.",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const insert = db.prepare(`
    INSERT INTO packages (title, location, category, price, short_description, full_description, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  for (const pkg of initialPackages) {
    insert.run(pkg.title, pkg.location, pkg.category, pkg.price, pkg.short_description, pkg.full_description, pkg.image);
  }
}

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "public", "uploads");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));
  app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // --- API Routes ---

  // Admin Login
  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body;
    const admin = db.prepare("SELECT * FROM admins WHERE email = ?").get(email) as any;
    if (!admin || !bcrypt.compareSync(password, admin.password)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, { expiresIn: "24h" });
    res.json({ token });
  });

  // Packages API
  app.get("/api/packages", (req, res) => {
    const { category } = req.query;
    let query = "SELECT * FROM packages";
    let params = [];
    if (category) {
      query += " WHERE category = ?";
      params.push(category);
    }
    const packages = db.prepare(query).all(...params);
    res.json(packages);
  });

  app.get("/api/packages/:id", (req, res) => {
    const pkg = db.prepare("SELECT * FROM packages WHERE id = ?").get(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  });

  app.post("/api/packages", authenticateToken, upload.single("image"), (req: any, res) => {
    const { title, location, category, price, short_description, full_description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";
    const result = db.prepare(`
      INSERT INTO packages (title, location, category, price, short_description, full_description, image)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(title, location, category, price, short_description, full_description, imageUrl);
    res.json({ id: result.lastInsertRowid });
  });

  app.put("/api/packages/:id", authenticateToken, upload.single("image"), (req: any, res) => {
    const { title, location, category, price, short_description, full_description } = req.body;
    let query = `
      UPDATE packages SET 
      title = ?, location = ?, category = ?, price = ?, 
      short_description = ?, full_description = ?
    `;
    let params = [title, location, category, price, short_description, full_description];

    if (req.file) {
      query += ", image = ?";
      params.push(`/uploads/${req.file.filename}`);
    }

    query += " WHERE id = ?";
    params.push(req.params.id);

    db.prepare(query).run(...params);
    res.json({ success: true });
  });

  app.delete("/api/packages/:id", authenticateToken, (req, res) => {
    db.prepare("DELETE FROM packages WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Messages API
  app.post("/api/messages", (req, res) => {
    const { name, email, message } = req.body;
    db.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)").run(name, email, message);
    res.json({ success: true });
  });

  app.get("/api/messages", authenticateToken, (req, res) => {
    const messages = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
    res.json(messages);
  });

  app.delete("/api/messages/:id", authenticateToken, (req, res) => {
    db.prepare("DELETE FROM messages WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // --- Vite / Client ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
