import * as Model from "../models/autores.model.js";

export const getAutores = () => Model.getAll();
export const getAutor = (id) => Model.getById(id);
export const createAutor = (data) => Model.create(data);
export const updateAutor = (id, data) => Model.update(id, data);
export const patchAutor = (id, data) => Model.patch(id, data);
export const deleteAutor = (id) => Model.remove(id);
export const buscarAutor = (nombre) => Model.search(nombre);