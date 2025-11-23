import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import db from "./db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Fix dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// PORT
const PORT = process.env.PORT || 5000;

// ------------------ API ROUTES ------------------
app.post("/api/shorten", (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortCode = Math.random().toString(36).substring(2, 8);

  db.run(
    "INSERT INTO links (code, url, clicks) VALUES (?, ?, 0)",
    [shortCode, longUrl],
    function (err) {
      if (err) return res.status(500).json({ error: "DB Error" });

      res.json({
        shortUrl: `${process.env.BASE_URL}/${shortCode}`,
      });
    }
  );
});

app.get("/:code", (req, res) => {
  const code = req.params.code;

  db.get("SELECT url, clicks FROM links WHERE code = ?", [code], (err, row) => {
    if (err || !row) return res.status(404).send("URL not found");

    db.run("UPDATE links SET clicks = ? WHERE code = ?", [
      row.clicks + 1,
      code,
    ]);

    res.redirect(row.url);
  });
});

// ------------------ SERVE FRONTEND ------------------
const frontendDir = path.join(__dirname, "../frontend/build");

app.use(express.static(frontendDir));

// FIX: Express 5 fallback route (regex)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});

// ------------------ START SERVER ------------------
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
