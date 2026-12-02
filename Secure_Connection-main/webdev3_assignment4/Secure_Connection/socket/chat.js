const { Server } = require('socket.io');

function initChat(server) {

  const io = new Server(server, {
    cors: {
      origin: '*', 
      methods: ['GET', 'POST'],
    },
  });


  const users = new Map();

  io.on('connection', (socket) => {
   
    console.log(`\nUser connected: ${socket.id}`);

 
    socket.join('general');
  
    console.log(`${socket.id} joined room general`);


    socket.on('register', (username) => {
      users.set(socket.id, username);
      console.log(`${socket.id} registered as ${username}`);
    });

 
    socket.on('chat:message', (message) => {
      const username = users.get(socket.id) || 'Anonymous';

      console.log(`[general] ${username}: ${message}`);

      io.to('general').emit('chat:message', {
        room: 'general',
        user: username,
        message: message,
        timestamp: new Date().toISOString(),
      });
    });


    socket.on('disconnect', () => {
      const username = users.get(socket.id);
      console.log(`User disconnected: ${socket.id} ${username ? `(${username})` : ''}`);
      users.delete(socket.id);
    });
  });

  return io;
}

module.exports = initChat;