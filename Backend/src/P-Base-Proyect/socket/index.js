import { io } from '../../server.js';

let connectedUsers = 0;
let frontendStatus = "offline";

export const socketEvents = () => {
    io.on('connection', (socket) => {
        connectedUsers++;

        if (frontendStatus !== "online") {
            frontendStatus = "online";
            console.log("🟢 Frontend activo");
        }

        console.log("👤----🟢 Usuario conectado: ", socket.id, " | Usuarios: ", connectedUsers);
        
        socket.on("disconnect", ()=>{
            connectedUsers--;

            console.log("👤----🔴 Usuario desconectado: ", socket.id, " | Usuarios: ", connectedUsers);

            if(connectedUsers === 0) {
                frontendStatus = "offline";
                console.log("🔴 Frontend apagado");
            }
        });
    });
};