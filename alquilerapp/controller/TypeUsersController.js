//Controller tipo de usuario
import { TypeUsersModel } from "../model/TypeUsersModel.js";

export const getTypeUsers = async (req, res) => {
  try {
    const types = await TypeUsersModel.findAll({ where: { state: true } });
    res.status(200).json(types);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTypeUsers = async (req, res) => {
  try {
    const { type } = req.body;
    if (!type) {
      res.status(400).json({ message: "Se requiere tipo" });
    }
    const types = await TypeUsersModel.create(req.body);
    res.status(201).json({ message: "Crear", types });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTypeUsers = async (req, res) => {
  if (!req.body.type) {
    res.status(400).json({ message: "Se requiere tipo" });
  }
  const type = await TypeUsersModel.findOne({ where: { id: req.params.id } });
  if (type) {
    type.set(req.body);
    await type.save();
    res.status(200).json({ message: "Actualizado" });
  } else {
    res.status(404).json({ message: "Tipo no valido" });
  }
};

export const deleteTypeUsers = async (req, res) => {
  const type = await TypeUsersModel.findOne({ where: { id: req.params.id } });
  if (type) {
    type.set({ ...type, state: false });
    await type.save();
    res.status(200).json({ message: "Eliminar" });
  } else {
    res.status(404).json({ message: "Tipo no valido" });
  }
};
