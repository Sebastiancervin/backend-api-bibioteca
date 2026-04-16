import * as s from "../services/prestamos.service.js";

export const getPrestamos = async (req,res)=> res.json(await s.getPrestamos());

export const getPrestamo = async (req,res)=>{
  const data = await s.getPrestamo(req.params.id);
  if(!data) return res.status(404).json({message:"No encontrado"});
  res.json(data);
};

export const createPrestamo = async (req,res)=>{
  const id = await s.crearPrestamo(req.body);
  res.status(201).json({id});
};

export const updatePrestamo = async (req,res)=>{
  await s.updatePrestamo(req.params.id, req.body);
  res.json({message:"Actualizado"});
};

export const patchPrestamo = async (req,res)=>{
  await s.patchPrestamo(req.params.id, req.body);
  res.json({message:"Modificado"});
};

export const deletePrestamo = async (req,res)=>{
  await s.deletePrestamo(req.params.id);
  res.json({message:"Eliminado"});
};

export const getActivos = async (req,res)=>{
  res.json(await s.getActivos());
};

export const getPorUsuario = async (req,res)=>{
  res.json(await s.getPorUsuario(req.params.id));
};