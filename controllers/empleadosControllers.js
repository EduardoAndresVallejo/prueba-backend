import Empleados from "../models/empleado.js";

const agregarEmpleado = async (req, res) => {
    const { email, cedula, telefono } = req.body;

    const existeEmail = await Empleados.findOne({ where: { email } });
        if (existeEmail) {
            return res.status(400).json({ msg: "Este email está registrado" });
        }
        
        const existeCedula = await Empleados.findOne({ where: { cedula } });
        if (existeCedula) {
            return res.status(400).json({ msg: "Este DNI está registrado" });
        }

        const existeTelefono = await Empleados.findOne({ where: { telefono } });
        if (existeTelefono) {
            return res.status(400).json({ msg: "Este teléfono está registrado" });
        }

    try {
        const empleadoAlmacenado = await Empleados.create(req.body);
        return res.json(empleadoAlmacenado);

    } catch (error) {
        console.log("🔥 ERROR EN BACKEND:", error);
        return res.status(500).json({ msg: "Error interno del servidor" });
    }
};


const obtenerempleados = async (req, res) => {
    const empleados = await Empleados.findAll();
    res.json(empleados);
};

const actualizarempleado = async (req, res) => {
    const { id } = req.params;
    const empleado = await Empleados.findByPk(id);

    if (!empleado) {
        return res.status(404).json({ msg: "No encontrado" });
    }

    try {
        await empleado.update(req.body);
        return res.json(empleado);

    } catch (error) {
        console.log("Error actualizando:", error);
        return res.status(500).json({ msg: "Error al actualizar" });
    }
};

const eliminarEmpleado = async (req, res) => {
    const { id } = req.params;
    const empleado = await Empleados.findByPk(id);

    if (!empleado) {
        return res.status(404).json({ msg: "No encontrado" });
    }

    try {
        await empleado.destroy();
        return res.json({ msg: "Empleado eliminado" });

    } catch (error) {
        console.log("Error eliminando:", error);
        return res.status(500).json({ msg: "Error al eliminar" });
    }
};

export {
    agregarEmpleado,
    obtenerempleados,
    actualizarempleado,
    eliminarEmpleado
};
