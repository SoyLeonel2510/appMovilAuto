import express from "express";



// todo: eliminar ruta, controlador de persona, la persona se debe gestionar dese usuario
// todo: ejemplo: user = model.finOne({ where: { id: userId }})
// todo: ejemplo: person = model.finOne({ where: { id: user.personId }})

import { updatePersona, changeImage } from "../controller/PersonsController.js";
import { verifyToken } from "../middleware/auth.js";
import multer from "multer";
import fs from "fs";

var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const { id } = req.params;
    const uploadPath = `./public/imagenes/${id}`;

    // Verifica si la carpeta del usuario existe, si no, créala
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },

  filename: function (req, file, cb) {
    const { id } = req.params;
    cb(null, file.originalname.trim());
  },
});
var upload = multer({ storage: storage });

const router = express.Router();
router.put("/person/:id", verifyToken, updatePersona);
router.put("/update/image/:id", upload.single("file"), changeImage);

export default router;
