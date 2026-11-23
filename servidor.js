
const http = require('http');
const fs = require('fs');
const path = require('path');

const carpeta = path.join(__dirname, 'dist/yugioh-academy/browser');

const tipos = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml'
};

http.createServer((req, res) => {
  let ruta = decodeURIComponent(req.url.split('?')[0]);

  if (ruta === '/') {
    ruta = '/index.csr.html';
  }

  const archivo = path.join(carpeta, ruta);

  fs.readFile(archivo, (error, contenido) => {
    if (error) {
      res.writeHead(404);
      res.end('Archivo no encontrado');
      return;
    }

    const extension = path.extname(archivo);

    res.writeHead(200, {
      'Content-Type': tipos[extension] || 'application/octet-stream'
    });

    res.end(contenido);
  });

}).listen(4200, () => {
  console.log('Servidor iniciado en http://localhost:4200');
});
