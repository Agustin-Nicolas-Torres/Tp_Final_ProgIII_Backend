import "dotenv/config";
import pkg from "pg";
const { Pool } = pkg;

//Conexion a la base de datos
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default pool;
