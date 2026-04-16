import * as LibroService from "../services/libro.service.js";

export const getLibros = async (req, res) => {
  try {
    const data = await LibroService.obtenerLibros();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getLibro = async (req, res) => {
  try {
    const data = await LibroService.obtenerLibro(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createLibro = async (req, res) => {
  try {
    const { titulo, autor_id, categoria_id } = req.body;

    if (!titulo || !autor_id || !categoria_id) {
      return res.status(400).json({ message: "Datos incompletos" });
    }

    const id = await LibroService.crearLibro(req.body);

    res.status(201).json({ message: "Libro creado", id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateLibro = async (req, res) => {
  try {
    await LibroService.actualizarLibro(req.params.id, req.body);
    res.status(200).json({ message: "Libro actualizado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const patchLibro = async (req, res) => {
  try {
    await LibroService.editarParcialLibro(req.params.id, req.body);
    res.status(200).json({ message: "Libro modificado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteLibro = async (req, res) => {
  try {
    await LibroService.eliminarLibro(req.params.id);
    res.status(200).json({ message: "Libro eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ⭐ CUSTOM
export const getDisponibles = async (req, res) => {
  try {
    const data = await LibroService.obtenerDisponibles();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPorAutor = async (req, res) => {
  try {
    const data = await LibroService.obtenerPorAutor(req.params.id);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};