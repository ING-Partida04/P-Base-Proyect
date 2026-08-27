import dotenv from "dotenv";

dotenv.config();

export default {
    HOST: process.env.HOST || 'NO ENCONTRO VARRIABLE DE ENTORNO',
    PORT: process.env.PORT || 3500,
    API_URL: process.env.API_URL || '/P-Base-Proyect',
    SERVER: process.env.SERVER || 'localhost',
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173'
}
