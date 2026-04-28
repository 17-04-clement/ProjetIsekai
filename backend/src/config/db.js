const mysql = require("mysql2");

// connexion à la base
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD
});

db.connect((err) => {
  if (err) {
    console.log("Erreur connexion DB :", err);
  } else {
    console.log("MySQL connecté");
  }
});

module.exports = db;