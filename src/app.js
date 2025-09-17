const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const http = require('http');
const { Server } = require('socket.io');

const app = express();

// Création du serveur HTTP pour supporter socket.io
const server = http.createServer(app);

// Configuration socket.io
const io = new Server(server, {
  cors: {
    origin: '*', // Remplace par ton domaine ou http://localhost:3000 si besoin
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  }
});

// Middleware pour rendre io accessible dans les routes (si nécessaire)
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Middlewares Express
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('dev'));

// Routes API
const routes = require('./routes');
app.use('/api', routes);

// Route par défaut
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Wassy API!' });
});

// Gestion des connexions Socket.IO
io.on('connection', (socket) => {
  console.log('Un client est connecté');

  socket.on('disconnect', () => {
    console.log('Client déconnecté');
  });
});

// Export du serveur HTTP (et non plus de l'app uniquement)
module.exports = server;
