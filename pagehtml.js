const fs = require('fs');        
const http = require('http');    
const PORT = 3000;

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      res.end("<h1>Erreur serveur</h1>");
      return;
    }

    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <html>
        <body>
          <h1>Mon titre</h1>
          <p>${data}</p>
          <footer>Mon serveur Node.js</footer>
        </body>
      </html>
    `);
  });
});

server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
