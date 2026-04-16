import * as m from "../models/prestamos.model.js";

export const getPrestamos = ()=> m.getAll();
export const getPrestamo = (id)=> m.getById(id);
export const crearPrestamo = (data)=> m.create(data);
export const updatePrestamo = (id,data)=> m.update(id,data);
export const patchPrestamo = (id,data)=> m.patch(id,data);
export const deletePrestamo = (id)=> m.remove(id);

export const getActivos = ()=> m.activos();
export const getPorUsuario = (id)=> m.getByUsuario(id);