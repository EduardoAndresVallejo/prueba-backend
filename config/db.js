import { Sequelize } from 'sequelize'; 

const sequelize = new Sequelize('railway', 'root', 'ETwOJTZLmVnZGMSBqGZpjcCAWcDzAUCc', {
  host: 'interchange.proxy.rlwy.net',
  dialect: 'mysql',
  port: 20274,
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
   