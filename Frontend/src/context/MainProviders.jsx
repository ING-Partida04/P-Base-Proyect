import { Index_Socket } from "./SocketProviders";
import { Index_Server } from "./ServerProviders";

export const Main_Providers = ({ children }) => {
    
    return (
        <>
            <Index_Socket>
                <Index_Server>
                    { children }
                </Index_Server>
            </Index_Socket>
        </>
    );
}