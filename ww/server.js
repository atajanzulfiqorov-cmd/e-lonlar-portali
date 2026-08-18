import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 5000;

// ESM modullarda __dirname o'rniga:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware'lar
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTML va Static fayllar papkasini ko'rsatish
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Asosiy sahifa - index.html ni chiqaradi
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Test uchun API route
app.post('/api/ads', (req, res) => {
  res.status(200).json({ message: "E'lon qabul qilindi!" });
});

app.listen(PORT, () => {
  console.log(`Server ishlamoqda: http://localhost:${PORT}`);
});