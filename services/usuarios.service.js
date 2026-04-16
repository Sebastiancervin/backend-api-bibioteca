import * as m from "../models/usuarios.model.js";

export const getUsuarios = ()=> m.getAll();
export const getUsuario = (id)=> m.getById(id);
export const createUsuario = (data)=> m.create(data);
export const updateUsuario = (id,data)=> m.update(id,data);
export const patchUsuario = (id,data)=> m.patch(id,data);
export const deleteUsuario = (id)=> m.remove(id);

export const getPorEmail = (email)=> m.getByEmail(email);
export const getConPrestamos = ()=> m.getUsuariosConPrestamos();