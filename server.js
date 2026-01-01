import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.static("public"));

// Root page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Core route — matches both /api and /api/:date
app.get("/api/:date?", (req, res) => {
  const { date } = req.params;
  let d;

  if (!date) {
    // No param → current time
    d = new Date();
  } else if (/^-?\d+$/.test(date)) {
    // All digits (allow leading minus) → treat as Unix ms
    const ms = Number(date);
    d = new Date(ms);
  } else {
    // Otherwise, let the built-in parser try (ISO-8601 or RFC-2822, etc.)
    d = new Date(date);
  }

  if (isNaN(d.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  return res.json({
    unix: d.getTime(),
    utc: d.toUTCString(),
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`\n🚀 Timestamp API listening on http://localhost:${PORT}`)
);
