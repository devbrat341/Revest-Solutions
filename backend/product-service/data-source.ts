import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { Product } from './src/entities/product.entity';

config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'products_db',
  entities: [Product],
  migrations: ['src/migrations/*{.ts,.js}'],
  synchronize: false,
});
