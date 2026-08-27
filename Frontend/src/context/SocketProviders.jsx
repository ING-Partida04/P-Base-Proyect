import { createContext } from "react";

import { socket } from "../services/Socket";

export const SocketContext = createContext(null);

export const Index_Socket = ({ children }) => {

    return (
        <>
            <Socket>
                { children }
            </Socket>
        </>
    );
}

export const Socket = ({ children }) => {

    return (
        <SocketContext.Provider value={ socket }>
            { children }
        </SocketContext.Provider>
    );
}