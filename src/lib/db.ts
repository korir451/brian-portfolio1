import mysql from "mysql2/promise";

const {
  MYSQL_HOST,
  MYSQL_USER,
  MYSQL_PASSWORD,
  MYSQL_DATABASE,
} = process.env;

function requireEnv(value: string | undefined, name: string) {
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const pool = mysql.createPool({
  host: requireEnv(MYSQL_HOST, "MYSQL_HOST"),
  user: requireEnv(MYSQL_USER, "MYSQL_USER"),
  password: requireEnv(MYSQL_PASSWORD, "MYSQL_PASSWORD"),
  database: requireEnv(MYSQL_DATABASE, "MYSQL_DATABASE"),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});


