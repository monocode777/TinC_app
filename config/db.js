// config/db.js
import mysql from 'mysql2/promise';

// Crear la conexión a la base de datos
export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'ParqueaderosApp',
});
