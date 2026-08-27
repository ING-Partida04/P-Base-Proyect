import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import http from 'http';
import { Server } from 'socket.io';

import config from './config/config.js';
import { routerAPI } from './P-Base-Proyect/routes/index.js';
import { socketEvents } from './P-Base-Proyect/socket/index.js';

import { getServerURL,obtainLocalIP,updateLocalIP,onlyLocalhost } from './utils/IP.js';

// =========================
// SERVER CREATION
// =========================

const app = express();

app.set('port', config.PORT);
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// =========================
// SERVER HTTP
// =========================

const server = http.createServer(app);

// =========================
// SOCKET.IO
// =========================

export const io = new Server(server, {
    cors:{
        origin: (origin, callback) => {
            const allowedOrigins = [
                "http://localhost",
                "http://192.168."
            ];

            if (!origin) return callback(null, true);

            const allowed = allowedOrigins.some(url =>
                origin.startsWith(url)
            );

            callback(
                allowed ? null : new Error("Origen no permitido"),
                allowed
            );
        },

        methods: ["GET", "POST"]
    }
});

// =========================
// START
// =========================

server.listen(config.PORT, config.HOST, async () => {
    console.log(`Servidor iniciado`);
    console.log(`Dirección local del servidor: ${getServerURL()}${config.API_URL}/`);
});

// =========================
// BASE URL
// =========================

app.get(config.API_URL, (req,res)=>{
    res.send("Backend funcionando...");
});

// =========================
// SERVER CONFIGURATION
// =========================

app.get(`${config.API_URL}/server/config`, onlyLocalhost, (req, res) => {
    res.json({
        ok: true,
        url: getServerURL(),
        ip: obtainLocalIP(),
        port: config.PORT,
        api: config.API_URL,
    });
});

// =========================
// SOCKET EVENTS
// =========================

socketEvents();

// =========================
// ROUTES
// =========================

routerAPI(app);

// =========================
// UPDATE LOCAL IP
// =========================

updateLocalIP();