import express from 'express';
import cors from "cors";
import { PORT } from './config/config.js';
import { TypeUsersRouter } from './routes/TypeUsersRouter.js';
import { RouterUser } from './routes/UserRouter.js';
import { sequelize } from "./db/conexion.js";
import { RegistrarAutoRouter } from './routes/RegistrarAutoRouter.js';
import  PersonRouter  from './routes/PersonRouter.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { ReservaRouter } from './routes/ReservaRoute.js';

const _PORT = PORT || 3000;
const app = express();

// imaganes
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Usa las rutas definidas para cada recurso con sus respectivos prefijos
app.use('/api', TypeUsersRouter);
app.use('/api', RouterUser);
app.use('/api', RegistrarAutoRouter);
app.use('/api', PersonRouter);
app.use('/api', ReservaRouter);

const main = async () => {
    try {
        await sequelize.authenticate();
        console.log('Base de datos conectada.');
        await sequelize.sync({ alter: false });
        app.listen(_PORT, () => {
            console.log(`Servidor corriendo en el puerto => ${_PORT}`);
        });
    } catch (error) {
        console.log(`Error: ${error}`);
    }
};

main();


