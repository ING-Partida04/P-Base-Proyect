import os from "os";

import config from "../config/config.js";

import { io } from "../server.js";

export function obtainLocalIP () {
    const interfaces = os.networkInterfaces();

    for (const name in interfaces) {
        for (const net of interfaces[name]) {

            if (
                net.family === "IPv4" &&
                !net.internal
            ) {
                return net.address;
            }

        }
    }

    return "localhost";
}

export function getServerURL () {
    return `http://${obtainLocalIP()}:${config.PORT}`;
}

export function updateLocalIP () {
    let currentIP = obtainLocalIP();

    setInterval(() => {

        const newIP = obtainLocalIP();

        if (newIP !== currentIP) {

            console.log("");
            console.log("========================================");
            console.log("⚠️  LA IP LOCAL HA CAMBIADO");
            console.log(`Anterior: http://${currentIP}:${config.PORT}${config.API_URL}/`);
            console.log(`Nueva:    http://${newIP}:${config.PORT}${config.API_URL}/`);
            console.log("========================================");
            console.log("");

            currentIP = newIP;

            io.emit("Changed-Local-IP");
        }

    }, 3000);
}

export const onlyLocalhost = (req, res, next) => {

    const ip = req.ip || req.socket.remoteAddress;

    const isLocal =
        ip === "::1" ||
        ip === "127.0.0.1" ||
        ip === "::ffff:127.0.0.1";

    if (!isLocal) {
        return res.status(403).json({
            ok: false,
            message: "Solo localhost."
        });
    }

    next();
};