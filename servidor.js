
const express = require('express');
const compression = require('compression');
const path = require('path');

const app = express();

const carpeta = path.join(__dirname, 'dist/yugioh-academy/browser');

// Activar compresión Gzip
app.use(compression({
  threshold: 0
}));

// Servir los archivos de Angular
app.use(express.static(carpeta));

// Página principal
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(carpeta, 'index.csr.html'));
});

// Iniciar servidor
app.listen(4000, () => {
  console.log('Servidor iniciado en http://localhost:4000');
});
