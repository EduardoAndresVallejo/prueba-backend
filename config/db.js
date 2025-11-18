import { Sequelize } from 'sequelize'; 

const sequelize = new Sequelize('crud_spa_prueba', 'root', 'Eduardo2021', {
  host: '127.0.0.1',
  dialect: 'mysql',
  port: 3306,
  logging: false,
});

export const conectarDB = async () => {
  try {
    await sequelize.authenticate();
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
    process.exit(1);
  }
};

export {sequelize}
   