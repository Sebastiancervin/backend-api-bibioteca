import { pool } from "../config/db.js";

export const getAll = async ()=>{
  const [rows] = await pool.query("SELECT * FROM usuarios");
  return rows;
};

export const getById = async (id)=>{
  const [rows] = await pool.query("SELECT * FROM usuarios WHERE id=?", [id]);
  return rows[0];
};

export const create = async ({nombre,email})=>{
  const [result] = await pool.query(
    "INSERT INTO usuarios (nombre,email) VALUES (?,?)",
    [nombre,email]
  );
  return result.insertId;
};

export const update = async (id,{nombre,email})=>{
  await pool.query("UPDATE usuarios SET nombre=?, email=? WHERE id=?",[nombre,email,id]);
};

export const patch = async (id,data)=>{
  const fields=[]; const values=[];
  for(let key in data){ fields.push(`${key}=?`); values.push(data[key]); }
  values.push(id);
  await pool.query(`UPDATE usuarios SET ${fields.join(",")} WHERE id=?`, values);
};

export const remove = async (id)=>{
  await pool.query("DELETE FROM usuarios WHERE id=?", [id]);
};

export const getByEmail = async (email)=>{
  const [rows] = await pool.query("SELECT * FROM usuarios WHERE email=?", [email]);
  return rows[0];
};

export const getUsuariosConPrestamos = async ()=>{
  const [rows] = await pool.query(`
    SELECT u.*, p.id as prestamo_id
    FROM usuarios u
    LEFT JOIN prestamos p ON u.id = p.usuario_id
  `);
  return rows;
};