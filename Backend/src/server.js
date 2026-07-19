const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

app.use(cors());
app.use(express.json());


const server = http.createServer(app);


const io = new Server(server, {
    cors:{
        origin:"http://localhost:5173"
    }
});


io.on("connection", (socket)=>{

    console.log("Usuario conectado:", socket.id);


    socket.on("disconnect", ()=>{
        console.log("Usuario desconectado");
    });

});


app.get("/", (req,res)=>{
    res.send("Backend funcionando");
});


server.listen(3000,()=>{
    console.log("Servidor en puerto 3000");
});