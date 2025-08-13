const mongoose = require('mongoose');

const NoticiaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  imagen: { type: String },
  fecha: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Noticia', NoticiaSchema);
