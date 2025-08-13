// Script opcional para insertar noticias de ejemplo en la BD
const mongoose = require('mongoose');
const Noticia = require('./models/Noticia');
require('dotenv').config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ick-noticias';

mongoose.connect(MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(async () => {
    console.log('Conectado. Insertando noticias...');
    await Noticia.deleteMany({});
    await Noticia.insertMany([
      { titulo: 'Inauguración de la Expo Arduino', imagen: 'https://picsum.photos/600/400?random=1', fecha: '2025-08-19' },
      { titulo: 'Ganadores del Concurso de Robótica', imagen: 'https://picsum.photos/600/400?random=2', fecha: '2025-08-10' }
    ]);
    console.log('Hecho.');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
