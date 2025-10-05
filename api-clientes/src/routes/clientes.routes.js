import { Router } from "express";
import { body, param, validationResult } from "express-validator";
import {
  listarClientes,
  obtenerCliente,
  crearCliente,
  actualizarCliente,
  borrarCliente,
} from "../controllers/clientes.controller.js";

const router = Router();

const validar = (validations) => [
  ...validations,
  (req, res, next) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      return res
        .status(400)
        .json({ error: "Datos inválidos", detail: result.array() });
    }
    next();
  },
];

router.get("/", listarClientes);

router.get("/:id", validar([param("id").isInt({ min: 1 })]), obtenerCliente);

router.post(
  "/",
  validar([
    body("nombre").isString().isLength({ min: 1, max: 80 }),
    body("apellido").isString().isLength({ min: 1, max: 80 }),
    body("edad").isInt({ min: 0, max: 120 }),
    body("dpi").matches(/^\d{13}$/),
  ]),
  crearCliente
);

router.put(
  "/:id",
  validar([
    param("id").isInt({ min: 1 }),
    body("nombre").isString().isLength({ min: 1, max: 80 }),
    body("apellido").isString().isLength({ min: 1, max: 80 }),
    body("edad").isInt({ min: 0, max: 120 }),
    body("dpi").matches(/^\d{13}$/),
  ]),
  actualizarCliente
);

router.delete("/:id", validar([param("id").isInt({ min: 1 })]), borrarCliente);

export default router;
