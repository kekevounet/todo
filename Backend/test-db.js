const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'todo_db',
  connectTimeout: 3000
});

async function testConnection() {
  try {
    console.log("Tentative de connexion à MariaDB...");
    const conn = await pool.getConnection();
    console.log("Connexion reussie à MariaDB !");
    const rows = await conn.query("SELECT 1 + 1 AS result");
    console.log("Test de requete :", rows);
    conn.release();
    process.exit(0);
  } catch (err) {
    console.error("Erreur de connexion directe :", err.message);
    process.exit(1);
  }
}

testConnection();