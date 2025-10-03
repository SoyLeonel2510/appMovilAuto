import express from 'express';
import { getRegistrarAuto, createRegistrarAuto,getautoById, updateRegistrarAuto, deleteRegistrarAuto, searchauto,ImageAuto } from '../controller/RegistrarAutoController.js';
import { verifyToken } from '../middleware/auth.js';
import multer from "multer";


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Especificamos la carpeta de destino para las imágenes subidas
    cb(null, './public/imagenes');
  },
  filename: (req, file, cb) => {
    // Especificamos el nombre del archivo con la fecha actual y el nombre original
    const{id}= req.params;
    cb(null, id+"-"+file.originalname);
  },
});
var upload = multer({ storage: storage }); // Middleware de multer

const routera = express.Router();
routera.post('/search/auto',searchauto);
routera.get('/type/auto', getRegistrarAuto);
routera.put('/type/auto/:id', updateRegistrarAuto);
routera.delete('/type/auto/:id', deleteRegistrarAuto);
routera.post('/registerauto', upload.single('image'), createRegistrarAuto);  
routera.put("/auto/:id/image", upload.single("file"), ImageAuto);
routera.get("/auto/:id", getautoById);

//routera.post('/type/auto', createRegistrarAuto);
//routera.post('/search/auto', searchauto);
export const RegistrarAutoRouter = routera;