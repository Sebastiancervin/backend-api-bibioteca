import { pool } from "../config/db.js";

export const getAll = async () => {
  const [rows] = await pool.query("SELECT * FROM autores");
  return rows;
};

export const getById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM autores WHERE id=?", [id]);
  return rows[0];
};

export const create = async ({ nombre }) => {
  const [result] = await pool.query(
    "INSERT INTO autores (nombre) VALUES (?)",
    [nombre]
  );
  return result.insertId;
};

export const update = async (id, { nombre }) => {
  await pool.query("UPDATE autores SET nombre=? WHERE id=?", [nombre, id]);
};

export const patch = async (id, data) => {
  await pool.query("UPDATE autores SET nombre=? WHERE id=?", [
    data.nombre,
    id,
  ]);
};

export const remove = async (id) => {
  await pool.query("DELETE FROM autores WHERE id=?", [id]);
};

export const search = async (nombre) => {
  const [rows] = await pool.query(
    "SELECT * FROM autores WHERE nombre LIKE ?",
    [`%${nombre}%`]
  );
  return rows;
};