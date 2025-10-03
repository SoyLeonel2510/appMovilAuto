import { RegistrarAutoModel } from "../model/RegistrarAutoModel.js";

// Obtener todos los autos registrados
export const getRegistrarAuto = async (req, res) => {
  try {
    const auto = await RegistrarAutoModel.findAll({
      where: { state: true }, // Corrección: `where` debe estar dentro del objeto de opciones
      attributes: ['id', 'image', 'modelo', 'marca', 'year', 'placa', 'color'],
    });
    res.status(200).json({ auto });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getautoById = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID desde la URL

    const auto = await RegistrarAutoModel.findOne({
      where: { id }, // Buscar el bus por ID
      attributes: [ 'image', 'modelo', 'marca', 'year', 'placa', 'color']
    });

    if (!auto) {
      return res.status(404).json({ message: "Bus not found" });
    }

    res.status(200).json({ auto });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchauto = async (req, res) => {
  try {
    const { placa } = req.body;

    // Validar si la placa fue enviada
    if (!placa) {
      return res.status(400).json({ message: "Placa es requerida" });
    }

    // Buscar el auto por número de placa
    const registroauto = await RegistrarAutoModel.findOne({ where: { placa } });

    // Si no se encuentra el auto
    if (!registroauto) {
      return res.status(404).json({ message: "No se encontró el auto con esa placa" });
    }

    // Responder con los datos del auto encontrado
    res.status(200).json({ auto: registroauto });
  } catch (error) {
    console.error("Error al buscar el auto:", error);
    res.status(500).json({ message: "Error interno al buscar el auto" });
  }
};
/*export const searchauto=async(req, res)=>{
  try{
      const {placa}=req.body;
      const registroauto = await RegistrarAutoModel.findOne({where:{placa:placa}});
      res.status(200).json({registroautos:registroauto})
      }catch(error){
      console.log(error);
      res.status(500).json({ message:"Error search" });
    }
};*/


// Crear un nuevo auto registrado
export const createRegistrarAuto = async (req, res) => {
  try {
    const { modelo, marca, year, placa, color } = req.body;
    console.log("Datos recibidos:", req.body);
    // Validación: verifica que todas las entradas estén presentes
    if ( !modelo || !marca || !year || !placa || !color) {
      return res.status(400).json({ message: "Todas las entradas son requeridas" });
    }

    const image = req.file ? req.file.filename : null;
    console.log("Imagen subida:", image);

    // Crear el registro
    const newauto = await RegistrarAutoModel.create({
      image,
      modelo,
      marca,
      year,
      placa,
      color,
      //users_id, // Validar que `users_id` exista en tu base de datos si es necesario
    });

    res.status(201).json({ message: "Auto creado con éxito", auto:newauto });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar un auto registrado
export const updateRegistrarAuto = async (req, res) => {
    const { modelo, marca, year, placa, color } = req.body;

    // Verifica si el ID del auto existe en la base de datos
    if (!(modelo|| marca|| year|| placa|| color)) {
      return res.status(404).json({ message: "Auto no encontrado" });
    }
    const Auto = await RegistrarAutoModel.findOne({ where: { id: req.params.id } });
    if(Auto){
      Auto.set({...Auto,modelo:modelo,marca:marca,year:year,placa:placa,color:color});
      await Auto.save();
      res.status(200).json({ message: "Auto actualizado con éxito"});
    }else{
      res.status(404).json({message: "Error al Actualizar"});
    }
};

export const ImageAuto = async (req, res) => {
  const { id } = req.params;
  const file = req.file; // Asegúrate de que se usa req.file

  if (!file) {
    return res.status(400).json({ message: "Imagen es requerida" });
  }

  try {
    const auto = await RegistrarAutoModel.findOne({ where: { id } });
    if (auto) {
      auto.image = file.filename; // Actualizar solo la imagen
      await auto.save();
      return res.status(200).json({ message: "Imagen updated successfully", image: file.filename });
    } else {
      return res.status(404).json({ message: "Auto not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "An error occurred while updating the image" });
  }
};



// Eliminar (desactivar) un auto registrado
export const deleteRegistrarAuto = async (req, res) => {
    const Auto = await RegistrarAutoModel.findOne({ where: { id: req.params.id } });

    if (Auto) {
      Auto.set({...Auto,state:false});
      await Auto.save();
      res.status(200).json({ message: "Auto eliminado (desactivado) con éxito" });
  } else {
    res.status(404).json({ message: "Auto no encontrado" });
  }
};
