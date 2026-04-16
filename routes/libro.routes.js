import express from "express";
import * as c from "../controllers/libro.controller.js";

const router = express.Router();

router.get("/disponibles", c.getDisponibles);
router.get("/autor/:id", c.getPorAutor);

router.get("/", c.getLibros);
router.get("/:id", c.getLibro);
router.post("/", c.createLibro);
router.put("/:id", c.updateLibro);
router.patch("/:id", c.patchLibro);
router.delete("/:id", c.deleteLibro);

export default router;