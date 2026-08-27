const SERVER = import.meta.env.VITE_SERVER;
const PORT = import.meta.env.VITE_PORT;
const API_URL = import.meta.env.VITE_API_URL;

export const server = async () => {
    try {
        const response = await fetch(`http://${SERVER}:${PORT}${API_URL}/server/config`);
        const data = await response.json();

        return data;
    } catch (error) {
        console.error(error);
        return null;
    }
};