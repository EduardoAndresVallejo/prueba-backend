import express from "express"
const app = express()
import morgan from "morgan";
import { conectarDB, sequelize} from './config/db.js';
import empleadosRouters from './routes/empleadosRouters.js'

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀")
})

app.use(express.json());

const main = async () => {
  await conectarDB();

  await sequelize.sync({ alter: false }); // 👈 esto crea o actualiza las tablas
};

app.use(morgan("dev"))
main();

import cors from "cors";
app.use(cors());


app.use("/api/empleados", empleadosRouters)

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
