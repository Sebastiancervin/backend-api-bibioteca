import * as s from "../services/categorias.service.js";

export const getCategorias = async (req,res)=> res.json(await s.getCategorias());

export const getCategoria = async (req,res)=>{
  const data = await s.getCategoria(req.params.id);
  if(!data) return res.status(404).json({message:"No encontrado"});
  res.json(data);
};

export const createCategoria = async (req,res)=>{
  const id = await s.createCategoria(req.body);
  res.status(201).json({id});
};

export const updateCategoria = async (req,res)=>{
  await s.updateCategoria(req.params.id, req.body);
  res.json({message:"Actualizado"});
};

export const patchCategoria = async (req,res)=>{
  await s.patchCategoria(req.params.id, req.body);
  res.json({message:"Modificado"});
};

export const deleteCategoria = async (req,res)=>{
  await s.deleteCategoria(req.params.id);
  res.json({message:"Eliminado"});
};

export const buscarCategoria = async (req,res)=>{
  res.json(await s.buscarCategoria(req.params.nombre));
};

export const getConLibros = async (req,res)=>{
  res.json(await s.getCategoriasConLibros());
};