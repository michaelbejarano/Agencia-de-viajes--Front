const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    let fileName = req.url;

    if (fileName === '/') {
        fileName = '/index.html';
    }

    // 🔥 SI NO TIENE EXTENSIÓN → agregar .html
    if (!path.extname(fileName)) {
        fileName += '.html';
    }

    const filePath = path.join(__dirname, 'public', fileName);

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end('Archivo no encontrado');
        } else {
            const ext = path.extname(filePath);
            let contentType = 'text/html';

            switch (ext) {
                case '.js':
                    contentType = 'text/javascript';
                    break;
                case '.css':
                    contentType = 'text/css';
                    break;
                case '.png':
                    contentType = 'image/png';
                    break;
                case '.jpg':
                    contentType = 'image/jpeg';
                    break;
            }

            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});