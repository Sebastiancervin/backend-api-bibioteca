import { pool } from "../config/db.js";

export const getAll = async ()=>{
  const [rows] = await pool.query("SELECT * FROM categorias");
  return rows;
};

export const getById = async (id)=>{
  const [rows] = await pool.query("SELECT * FROM categorias WHERE id=?", [id]);
  return rows[0];
};

export const create = async ({nombre})=>{
  const [result] = await pool.query(
    "INSERT INTO categorias (nombre) VALUES (?)",[nombre]
  );
  return result.insertId;
};

export const update = async (id,{nombre})=>{
  await pool.query("UPDATE categorias SET nombre=? WHERE id=?", [nombre,id]);
};

export const patch = async (id,data)=>{
  await pool.query("UPDATE categorias SET nombre=? WHERE id=?", [data.nombre,id]);
};

export const remove = async (id)=>{
  await pool.query("DELETE FROM categorias WHERE id=?", [id]);
};

// ⭐ CUSTOM
export const search = async (nombre)=>{
  const [rows] = await pool.query(
    "SELECT * FROM categorias WHERE nombre LIKE ?",[`%${nombre}%`]
  );
  return rows;
};

export const getConLibros = async ()=>{
  const [rows] = await pool.query(`
    SELECT c.*, l.titulo
    FROM categorias c
    LEFT JOIN libros l ON c.id = l.categoria_id
  `);
  return rows;
};