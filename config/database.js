import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'sqlite',
  storage: 'database.sqlite',
  logging: false, // Set to true if you want SQL logs
});

export default sequelize;
