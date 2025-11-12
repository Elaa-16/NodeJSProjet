const http = require('http');

// Récupération du port passé en argument ou valeur par défaut 4000
const PORT = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`Serveur actif sur le port ${PORT}`);
});

server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
