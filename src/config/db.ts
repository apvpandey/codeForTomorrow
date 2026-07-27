import mysql from "mysql2/Promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123456",
  database: "test_db",
});
