import { PersonsModel } from "../model/PersonsModel.js";
import { API_URL } from "../config/config.js";

// todo: eliminar

export const updatePersona = async (req, res) => {
  const { id, email, person } = req.body;
  // todo: validar

  const { name, lastname, ci, address, phone } = person;

  if (!(name || lastname || ci || address || phone)) {
    res.status(400).json({ message: "Se requiere Datos" });
  }
  const personModel = await PersonsModel.findOne({ where: { id: req.params.id } });
  if (personModel) {
    personModel.set({
      ...personModel,
      name: name,
      lastname: lastname,
      ci: ci,
      address: address,
      phone: phone,
    });
    await personModel.save();
    res.status(200).json({ message: "Actualizado" });
  } else {
    res.status(404).json({ message: "Usuario no valido" });
  }
};

export const changeImage = async (req, res) => {
  const { id } = req.params;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ message: "Image is required" });
  }
  try {
    const person = await PersonsModel.findOne({ where: { id } });
    if (person) {
      const imageName = file.originalname.trim();
      const urlImagen = `${API_URL}/imagenes/${id}/${imageName}`; // tener en cuenta que debe ser el userId no personId

      person.set({
        ...person,
        photo: urlImagen,
      });
      await person.save();

      return res.status(200).json({ urlImagen: urlImagen });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "An error occurred while updating the image" });
  }
};
