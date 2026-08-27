import { io } from "socket.io-client";

const SERVER = import.meta.env.VITE_SERVER;
const PORT = import.meta.env.VITE_PORT;

export const socket = io(`http://${SERVER}:${PORT}`);