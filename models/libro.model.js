import { pool } from "../config/db.js";

export const getAllLibros = async () => {
  const [rows] = await pool.query("SELECT * FROM libros");
  return rows;
};

export const getLibroById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM libros WHERE id = ?", [id]);
  return rows[0];
};

export const createLibro = async (data) => {
  const { titulo, autor_id, categoria_id } = data;

  const [result] = await pool.query(
    "INSERT INTO libros (titulo, autor_id, categoria_id) VALUES (?, ?, ?)",
    [titulo, autor_id, categoria_id]
  );

  return result.insertId;
};

export const updateLibro = async (id, data) => {
  const { titulo, autor_id, categoria_id } = data;

  await pool.query(
    "UPDATE libros SET titulo=?, autor_id=?, categoria_id=? WHERE id=?",
    [titulo, autor_id, categoria_id, id]
  );
};

export const patchLibro = async (id, data) => {
  const fields = [];
  const values = [];

  for (let key in data) {
    fields.push(`${key}=?`);
    values.push(data[key]);
  }

  values.push(id);

  await pool.query(
    `UPDATE libros SET ${fields.join(", ")} WHERE id=?`,
    values
  );
};

export const deleteLibro = async (id) => {
  await pool.query("DELETE FROM libros WHERE id=?", [id]);
};


export const getLibrosDisponibles = async () => {
  const [rows] = await pool.query(
    "SELECT * FROM libros WHERE disponible = true"
  );
  return rows;
};

export const getLibrosPorAutor = async (autor_id) => {
  const [rows] = await pool.query(
    "SELECT * FROM libros WHERE autor_id = ?",
    [autor_id]
  );
  return rows;
};