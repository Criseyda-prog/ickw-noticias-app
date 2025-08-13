const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());

// Model & routes
const noticiasRoutes = require('./routes/noticias');
app.use('/api/noticias', noticiasRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ick-noticias';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error MongoDB:', err.message));

app.get('/', (req, res) => res.send('API ICK Noticias activa'));

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
