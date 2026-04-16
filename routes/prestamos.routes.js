import express from "express";
import * as c from "../controllers/prestamos.controller.js";

const router = express.Router();

router.get("/activos", c.getActivos);
router.get("/usuario/:id", c.getPorUsuario);

router.get("/", c.getPrestamos);
router.get("/:id", c.getPrestamo);
router.post("/", c.createPrestamo);
router.put("/:id", c.updatePrestamo);
router.patch("/:id", c.patchPrestamo);
router.delete("/:id", c.deletePrestamo);

export default router;