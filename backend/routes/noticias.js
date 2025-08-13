const express = require('express');
const router = express.Router();
const Noticia = require('../models/Noticia');

// Obtener todas las noticias
router.get('/', async (req, res) => {
  try {
    const noticias = await Noticia.find().sort({ createdAt: -1 });
    res.json(noticias);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener noticias' });
  }
});

// Crear noticia de ejemplo
router.post('/', async (req, res) => {
  try {
    const nueva = new Noticia(req.body);
    await nueva.save();
    res.json(nueva);
  } catch (err) {
    res.status(400).json({ error: 'Error al crear noticia' });
  }
});

module.exports = router;
