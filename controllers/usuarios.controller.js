import * as s from "../services/usuarios.service.js";

export const getUsuarios = async (req,res)=> res.json(await s.getUsuarios());

export const getUsuario = async (req,res)=>{
  const data = await s.getUsuario(req.params.id);
  if(!data) return res.status(404).json({message:"No encontrado"});
  res.json(data);
};

export const createUsuario = async (req,res)=>{
  const id = await s.createUsuario(req.body);
  res.status(201).json({id});
};

export const updateUsuario = async (req,res)=>{
  await s.updateUsuario(req.params.id, req.body);
  res.json({message:"Actualizado"});
};

export const patchUsuario = async (req,res)=>{
  await s.patchUsuario(req.params.id, req.body);
  res.json({message:"Modificado"});
};

export const deleteUsuario = async (req,res)=>{
  await s.deleteUsuario(req.params.id);
  res.json({message:"Eliminado"});
};

export const getPorEmail = async (req,res)=>{
  res.json(await s.getPorEmail(req.params.email));
};

export const getConPrestamos = async (req,res)=>{
  res.json(await s.getConPrestamos());
};