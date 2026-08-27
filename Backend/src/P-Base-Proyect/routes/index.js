import { Router } from 'express';
import config from '../../config/config.js';

export const routerAPI = (app) => {
    const router = Router();
    const api = config.API_URL;

    app.use(api, router);
    
    return router;
};