import pg from "pg";

export const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "users",
  password: "admin",
  port: 5432,
});

pool.query("SELECT NOW()").then((res) => {
  console.log(res.rows);
});
