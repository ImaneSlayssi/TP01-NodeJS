const http = require('http');
const students=[
  { id: 1, nom: 'Slayssi', prenom: 'Imane', filiere: 'FULL STACK' },
  { id: 2, nom: 'Benali', prenom: 'Youssef', filiere: 'DEV' },
  { id: 3, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
  { id: 4, nom: 'Alaoui', prenom: 'Omar', filiere: 'DEV' },
  { id: 5, nom: 'Idrissi', prenom: 'Salma', filiere: 'FULL STACK' }
];
const server = http.createServer((req, res)=>{
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method==='GET' && req.url ==='/'){
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Bienvenue dans Student API'
    }));}
  else if (req.method==='GET' && req.url ==='/students'){
    res.writeHead(200);
    res.end(JSON.stringify(students));}
  else if (req.method === 'GET' && req.url ==='/about'){
    res.writeHead(200);
    res.end(JSON.stringify({
      service: 'Student API',
      description: 'API de gestion des étudiants'
    }));}
  else if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'OK',
      service: 'Student API'
    }));}
  else {
    res.writeHead(404);
    res.end(JSON.stringify({
      message: 'Route inconnue'
    }));}});
server.listen(3000,() => {
  console.log('Student API démarrée sur le port 3000');
});