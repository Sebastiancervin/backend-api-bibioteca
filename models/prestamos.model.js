import { pool } from "../config/db.js";

export const getAll = async ()=>{
  const [rows] = await pool.query("SELECT * FROM prestamos");
  return rows;
};

export const getById = async (id)=>{
  const [rows] = await pool.query(
    "SELECT * FROM prestamos WHERE id=?",
    [id]
  );
  return rows[0];
};

export const create = async ({
  usuario_id,
  libro_id,
  fecha_prestamo,
  fecha_devolucion
})=>{

  const [result] = await pool.query(
    `INSERT INTO prestamos 
    (usuario_id, libro_id, fecha_prestamo, fecha_devolucion)
    VALUES (?, ?, ?, ?)`,
    [
      usuario_id,
      libro_id,
      fecha_prestamo,
      fecha_devolucion || null
    ]
  );

  return result.insertId;
};

export const update = async (id,data)=>{

  await pool.query(
    `UPDATE prestamos 
    SET usuario_id=?, libro_id=?, fecha_prestamo=?, fecha_devolucion=?
    WHERE id=?`,
    [
      data.usuario_id,
      data.libro_id,
      data.fecha_prestamo,
      data.fecha_devolucion,
      id
    ]
  );

};

export const patch = async (id,data)=>{

  const fields = [];
  const values = [];

  for(let key in data){
    fields.push(`${key}=?`);
    values.push(data[key]);
  }

  values.push(id);

  await pool.query(
    `UPDATE prestamos SET ${fields.join(",")} WHERE id=?`,
    values
  );

};

export const remove = async (id)=>{
  await pool.query(
    "DELETE FROM prestamos WHERE id=?",
    [id]
  );
};

export const activos = async ()=>{
  const [rows] = await pool.query(
    "SELECT * FROM prestamos WHERE fecha_devolucion IS NULL"
  );
  return rows;
};

export const getByUsuario = async (id)=>{
  const [rows] = await pool.query(
    "SELECT * FROM prestamos WHERE usuario_id=?",
    [id]
  );
  return rows;
};