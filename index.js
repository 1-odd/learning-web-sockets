const express = require('express')
const http = require('http')
const {Server} = require('socket.io')

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.json())
app.use(express.static('./public'))


io.on('connection', socket =>{
    console.log('A user connected: ' + socket.id)
    socket.send(`Welcome to the chat!  ${socket.id}`)

    socket.on('user-message', (message) => {
        console.log('New message:', message);
        io.emit('message', message);
    });

    
})


app.get('/', (req, res) => {
  res.sendFile(__dirname + './public/index.html')
})


server.listen(9000, () => {
  console.log('Server is listening on port 9000')
})