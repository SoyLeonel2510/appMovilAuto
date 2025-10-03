import express from 'express';
import { getReserva,getReservaById, createReserva, updateReserva, deleteReserva } from '../controller/ReservaController.js';

const routereserva = express.Router();

routereserva.get('/reservas', getReserva);
routereserva.delete('/reserva/:id', getReservaById);
routereserva.post('/reserva', createReserva);
routereserva.put('/reserva/:id', updateReserva);
routereserva.delete('/reserva/:id', deleteReserva);


export const ReservaRouter = routereserva;