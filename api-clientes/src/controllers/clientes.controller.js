import { pool } from "../db.js";

export const listarClientes = async (req, res) => {
  try {
    const [rows] = await pool.query("CALL sp_clientes_listar()");
    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Error al listar", detail: err.message });
  }
};

export const obtenerCliente = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query("CALL sp_clientes_obtener(?)", [id]);
    const item = rows[0][0];
    if (!item) return res.status(404).json({ error: "No encontrado" });
    return res.json(item);
  } catch (err) {
    return res.status(500).json({ error: "Error al obtener", detail: err.message });
  }
};

export const crearCliente = async (req, res) => {
  try {
    const { nombre, apellido, edad, dpi } = req.body;
    const [rows] = await pool.query("CALL sp_clientes_crear(?,?,?,?)",
      [nombre, apellido, edad, dpi]);
    const id = rows[0][0]?.id;
    return res.status(201).json({ id, nombre, apellido, edad, dpi });
  } catch (err) {
    if ((err?.code || "") === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "DPI ya existe" });
    }
    return res.status(400).json({ error: "No se pudo crear", detail: err.message });
  }
};

export const actualizarCliente = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nombre, apellido, edad, dpi } = req.body;
    const [rows] = await pool.query("CALL sp_clientes_actualizar(?,?,?,?,?)",
      [id, nombre, apellido, edad, dpi]);
    const afectadas = rows[0][0]?.afectadas ?? 0;
    if (!afectadas) return res.status(404).json({ error: "No encontrado" });
    return res.json({ id, nombre, apellido, edad, dpi });
  } catch (err) {
    if ((err?.code || "") === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "DPI ya existe" });
    }
    return res.status(400).json({ error: "No se pudo actualizar", detail: err.message });
  }
};

export const borrarCliente = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query("CALL sp_clientes_eliminar(?)", [id]);
    const afectadas = rows[0][0]?.afectadas ?? 0;
    if (!afectadas) return res.status(404).json({ error: "No encontrado" });
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: "Error al eliminar", detail: err.message });
  }
};
