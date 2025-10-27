
const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/productos', productRoutes);

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});

const path = require('path');

app.use(express.static(path.join(__dirname)));

