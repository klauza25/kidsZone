// server.js
const express = require('express');
const path = require('path');
const cors = require('cors');
const multer = require('multer');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Dossier pour les uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage });

// Liste des photos (simulée)
let photos = [
  { id: 1, url: '/uploads/activity1.jpg', alt: 'Atelier informatique' }
];

// Route : Lister les photos
app.get('/api/photos', (req, res) => {
  res.json(photos);
});

// Route : Upload d'image
app.post('/upload', upload.single('photo'), (req, res) => {
  const { alt } = req.body;
  const url = `/uploads/${req.file.filename}`;

  const newPhoto = { id: Date.now(), url, alt };
  photos.push(newPhoto);

  res.status(201).json(newPhoto);
});

app.listen(PORT, () => {
  console.log(`Backend démarré sur http://localhost:${PORT}`);
});