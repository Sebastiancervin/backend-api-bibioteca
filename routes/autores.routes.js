import express from "express";
import * as c from "../controllers/autores.controller.js";

const router = express.Router();

router.get("/buscar/:nombre", c.buscarAutor);

router.get("/", c.getAutores);
router.get("/:id", c.getAutor);
router.post("/", c.createAutor);
router.put("/:id", c.updateAutor);
router.delete("/:id", c.deleteAutor);

export default router;