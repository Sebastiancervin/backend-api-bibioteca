import * as LibroModel from "../models/libro.model.js";

export const obtenerLibros = () => LibroModel.getAllLibros();

export const obtenerLibro = (id) => LibroModel.getLibroById(id);

export const crearLibro = (data) => LibroModel.createLibro(data);

export const actualizarLibro = (id, data) =>
  LibroModel.updateLibro(id, data);

export const editarParcialLibro = (id, data) =>
  LibroModel.patchLibro(id, data);

export const eliminarLibro = (id) => LibroModel.deleteLibro(id);

export const obtenerDisponibles = () =>
  LibroModel.getLibrosDisponibles();

export const obtenerPorAutor = (autor_id) =>
  LibroModel.getLibrosPorAutor(autor_id);