const EventEmitter = require('events');

class AppEvents extends EventEmitter {}
const appEvents = new AppEvents();

appEvents.on('user:registered', (user) =>
  console.log(`📢 [EventEmitter] New user registered: ${user.username}`)
);

appEvents.on('note:created', (note) =>
  console.log(`📢 [EventEmitter] Note created: "${note.title}"`)
);

appEvents.on('auth:login', (user) =>
  console.log(`📢 [EventEmitter] User logged in: ${user.username}`)
);

module.exports = appEvents;