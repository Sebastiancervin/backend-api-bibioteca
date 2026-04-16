import express from "express";
import * as c from "../controllers/usuarios.controller.js";

const router = express.Router();

router.get("/email/:email", c.getPorEmail);
router.get("/con-prestamos", c.getConPrestamos);

router.get("/", c.getUsuarios);
router.get("/:id", c.getUsuario);
router.post("/", c.createUsuario);
router.put("/:id", c.updateUsuario);
router.patch("/:id", c.patchUsuario);
router.delete("/:id", c.deleteUsuario);

export default router;