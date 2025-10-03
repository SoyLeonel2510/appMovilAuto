import { ReservaModel } from "../model/ReservaModel.js";

export const getReserva = async (req, res) => {
  try {
    const reserva = await ReservaModel.findOne({ where: { state: true } });
    res.status(200).json(reserva);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getReservaById = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID desde la URL

    const reserva = await ReservaModel.findOne({
      where: { id }, // Buscar la reserva por ID
      attributes: [ 'dias', 'fechainicio', 'fechafin', 'auto', 'totalapagar', 'metodopago']
    });

    if (!reserva) {
      return res.status(404).json({ message: "Reserva not found" });
    }

    res.status(200).json({ reserva });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createReserva = async (req, res) => {
  try {
    const { dias, fechainicio, fechafin, auto, totalapagar, metodopago } = req.body;

    // Verificar que todos los campos estén presentes
    if (!dias || !fechainicio || !fechafin || !auto || !totalapagar || !metodopago) {
      return res.status(400).json({ message: "Todos los campos son requeridos." });
    }

    // Crear la reserva
    const reserva = await ReservaModel.create({
      dias,
      fechainicio,
      fechafin,
      auto,
      totalapagar,
      metodopago
    });

    return res.status(201).json({ message: "Reserva creada con éxito", reserva });
  } catch (error) {
    console.error('Error en crearReserva:', error);
    return res.status(500).json({ error: error.message });
  }
};

export const updateReserva = async (req, res) => {
  if (!req.body.type) {
    res.status(400).json({ message: "Se requiere la reserva" });
  }
  const reserva = await ReservaModel.findOne({ where: { id: req.params.id } });
  if (reserva) {
    reserva.set(req.body);
    await reserva.save();
    res.status(200).json({ message: "Actualizado" });
  } else {
    res.status(404).json({ message: "Reserva no valido" });
  }
};

export const deleteReserva = async (req, res) => {
  const reserva= await ReservaModel.findOne({ where: { id: req.params.id } });
  if (reserva) {
    reserva.set({ ...reserva, state: false });
    await reserva.save();
    res.status(200).json({ message: "Eliminar" });
  } else {
    res.status(404).json({ message: "Reserva no valido" });
  }
};