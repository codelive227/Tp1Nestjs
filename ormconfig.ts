// ormconfig.ts

import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

if (!process.env.DATABASE_HOST || !process.env.DATABASE_NAME || !process.env.DATABASE_USER) {
  throw new Error("Missing required database environment variables in .env file.");
}

// Nous définissons la configuration SANS typer explicitement l'objet ici,
// pour permettre l'inclusion de la propriété 'cli' sans erreur.
const config = {
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: false,
  migrationsRun: false,
  migrations: [__dirname + '/src/migrations/**/*{.ts,.js}'],
  
  // TypeScript devrait maintenant accepter 'cli' car l'objet n'est pas strictement typé comme PostgresConnectionOptions
  cli: {
    migrationsDir: 'src/migrations',
  },
} as DataSourceOptions; // Nous affirmons au final que c'est bien une DataSourceOptions


// Exportez une instance de DataSource pour la CLI
export default new DataSource(config);
