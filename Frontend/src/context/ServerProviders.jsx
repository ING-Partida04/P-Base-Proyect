import { createContext,useContext,useEffect,useState } from "react"

import { server } from "../services/Server";

import { SocketContext } from "./SocketProviders";

export const ServerContext = createContext(null);

export const Index_Server = ({ children }) => {

    return (
        <>
            <Server>
                { children }
            </Server>
        </>
    );
}
export const Server = ({ children }) => {
    const [isServer, setIsServer] = useState(null);

    const socket = useContext(SocketContext);

    useEffect(() => {
        const connect = async () => {
            const newServer = await server();

            if (!newServer) return;

            console.log(`Conectado con el servidor: ${newServer.url}${newServer.api}`);

            setIsServer(newServer);
        }

        const reconnect = async () => {
            const newServer = await server();

            if (!newServer) return;

            console.log(`Reconectado...`);
            console.log(`Conectado con el servidor: ${newServer.url}${newServer.api}`);

            setIsServer(newServer);
        }

        connect();

        socket.on("connect", () => { 
            console.log(`Conectado con socket: http://${import.meta.env.VITE_SERVER}:${import.meta.env.VITE_PORT}`);
        });

        socket.on("Changed-Local-IP", () => { 
            console.log(`Desconectado del servidor...`);

            reconnect();
        });

        socket.on("disconnect", () => {
            console.log(`Desconectado de socket: http://${import.meta.env.VITE_SERVER}:${import.meta.env.VITE_PORT}`);
        });

        return () => {
            socket.off("connect");
            socket.off("Changed-Local-IP");
            socket.off("disconnect");
        };
    }, []);

    return (
        <ServerContext.Provider value={[ isServer,setIsServer ]}>
            { children }
        </ServerContext.Provider>
    )
}