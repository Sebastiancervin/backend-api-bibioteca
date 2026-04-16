import * as s from "../services/autores.service.js";

export const getAutores = async (req, res) => {
  try {
    res.json(await s.getAutores());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getAutor = async (req, res) => {
  try {
    const data = await s.getAutor(req.params.id);
    if (!data) return res.status(404).json({ message: "No encontrado" });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const createAutor = async (req, res) => {
  try {
    if (!req.body.nombre)
      return res.status(400).json({ message: "Nombre requerido" });

    const id = await s.createAutor(req.body);
    res.status(201).json({ id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const updateAutor = async (req, res) => {
  try {
    await s.updateAutor(req.params.id, req.body);
    res.json({ message: "Actualizado" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const deleteAutor = async (req, res) => {
  try {
    await s.deleteAutor(req.params.id);
    res.json({ message: "Eliminado" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const buscarAutor = async (req, res) => {
  try {
    res.json(await s.buscarAutor(req.params.nombre));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};