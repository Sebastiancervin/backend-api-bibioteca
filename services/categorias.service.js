import * as m from "../models/categorias.model.js";

export const getCategorias = ()=> m.getAll();
export const getCategoria = (id)=> m.getById(id);
export const createCategoria = (data)=> m.create(data);
export const updateCategoria = (id,data)=> m.update(id,data);
export const patchCategoria = (id,data)=> m.patch(id,data);
export const deleteCategoria = (id)=> m.remove(id);

export const buscarCategoria = (nombre)=> m.search(nombre);
export const getCategoriasConLibros = ()=> m.getConLibros();