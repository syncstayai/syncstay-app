const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('Device connected: ' + socket.id);

    socket.on('new_order', (data) => {
        io.emit('send_to_kitchen', data);
    });
});

// CRITICAL FOR CLOUD: Use the environment's port, or 3000 if local
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`SyncStay running on port ${PORT}`);
});