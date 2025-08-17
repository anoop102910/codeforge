import pkg from 'pg';
const { Pool } = pkg;

export class DbConnection {
  poolInstance; // Explicitly define the type of poolInstance

  constructor() {
    const dbParams = {
      user: 'postgres',
      host: 'localhost',
      database: 'code-craft',
      password: 'postgres',
      port: 5433,
    };

    this.poolInstance = new Pool(dbParams);
  }

  getDbConnection() {
    return this.poolInstance;
  }
}
