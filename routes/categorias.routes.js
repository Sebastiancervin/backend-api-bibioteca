import express from "express";
import * as c from "../controllers/categorias.controller.js";

const router = express.Router();

router.get("/buscar/:nombre", c.buscarCategoria);
router.get("/con-libros", c.getConLibros);

router.get("/", c.getCategorias);
router.get("/:id", c.getCategoria);
router.post("/", c.createCategoria);
router.put("/:id", c.updateCategoria);
router.patch("/:id", c.patchCategoria);
router.delete("/:id", c.deleteCategoria);

export default router;