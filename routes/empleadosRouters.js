import express from "express"
const router = express.Router()
import { agregarEmpleado, obtenerempleados, actualizarempleado, eliminarEmpleado } from "../controllers/empleadosControllers.js"

router
    .route("")
    .post(agregarEmpleado)
    .get(obtenerempleados)

router
    .route('/:id')
    .put(actualizarempleado)
    .delete(eliminarEmpleado)

export default router