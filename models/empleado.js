import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Empleados = sequelize.define("Empleados", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cedula: {
    type: DataTypes.BIGINT,
    allowNull: false,
    unique: true,
  },
  sueldo: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  telefono: {
    type: DataTypes.BIGINT,
    allowNull: true,
    unique: true,
  },
  direccion: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: "Empleados",
  timestamps: true,       
});


export default Empleados;