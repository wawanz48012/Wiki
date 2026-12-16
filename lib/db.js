const { Pool } = require("pg");
let pool;
function db(){
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diisi");
  if (!pool) pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 3 });
  return pool;
}
module.exports = { db };
