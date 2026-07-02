const http=require("http")
const express=require("express");
const{Server}=require("socket.io");
const app=express();
const server=http.createServer(app);
const path=require("path");
const publicPath = path.join(__dirname, "public");
const PORT = parseInt(process.env.PORT, 10) || 4000;
const io=new Server(server,{
    cors:{
        origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:3004", "http://localhost:3005", "http://localhost:3006", "http://192.168.56.1:3004"],
        methods: ["GET", "POST"],
        credentials: true
    }
});

//Socket
io.on("connection",(socket)=>{
    console.log("User connected",socket.id);
    let username = null;

    socket.on("user-login", (data) => {
        username = data.username;
        console.log(`✓ User logged in: ${username} (${socket.id})`);
    });

    socket.on("user-message", (data) => {
        const username = data.username || "Anonymous";
        const message = data.text;
        console.log(`💬 [${username}]: ${message}`);
        io.emit("message", { username: username, text: message });
    });

    socket.on("disconnect", () => {
        console.log(`✗ User disconnected: ${username || socket.id}`);
    });
});

app.use(express.static(publicPath));
app.get("/",(req,res)=>{
    return res.sendFile(path.join(publicPath, "index.html"));
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Stop the other process or set PORT to a free port.`);
    } else {
        console.error('Server error:', err);
    }
    process.exit(1);
});

server.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));