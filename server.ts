import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";

const db = new Database("footprint.db");

// Initialize database
db.exec(`
  
  CREATE TABLE IF NOT EXISTS analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    platform TEXT,
    content TEXT,
    score INTEGER,
    risks TEXT,
    suggestions TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API Routes
  app.post("/api/analysis", (req, res) => {
    const { platform, content, score, risks, suggestions } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO analyses (platform, content, score, risks, suggestions)
        VALUES (?, ?, ?, ?, ?)
      `);
      const info = stmt.run(platform, content, score, JSON.stringify(risks), JSON.stringify(suggestions));
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      console.error("Database error:", error);
      res.status(500).json({ error: "Failed to save analysis" });
    }
  });

  app.get("/api/analysis", (req, res) => {
    try {
      const rows = db.prepare("SELECT * FROM analyses ORDER BY created_at DESC").all();
      const analyses = rows.map((row: any) => ({
        ...row,
        risks: JSON.parse(row.risks),
        suggestions: JSON.parse(row.suggestions)
      }));
      res.json(analyses);
    } catch (error) {
      console.error("Database error:", error);
      res.status(500).json({ error: "Failed to fetch analyses" });
    }
  });

  app.get("/api/analysis/stats", (req, res) => {
    try {
      const stats = db.prepare(`
        SELECT 
          COUNT(*) as total,
          AVG(score) as avgScore,
          (SELECT COUNT(*) FROM analyses WHERE score < 40) as highRiskCount,
          (SELECT COUNT(*) FROM analyses WHERE score >= 40 AND score < 70) as mediumRiskCount
        FROM analyses
      `).get();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Fallback for unmatched API routes
  app.use("/api/*", (req, res) => {
    res.status(404).json({ error: "API route not found" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
