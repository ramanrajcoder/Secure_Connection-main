require('dotenv').config();
const http = require('http'); 
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');
const initChat = require('./socket/chat'); 

const app = express();
connectDB();

app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);


const server = http.createServer(app); 


initChat(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});