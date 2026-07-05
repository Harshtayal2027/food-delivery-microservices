import dotenv from "dotenv";
import app from "./app.js";
import pool from "./db/postgres.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await pool.query("SELECT NOW()");

    console.log(" PostgreSQL Connected");

    app.listen(PORT, () => {
      console.log(` User Service running on port ${PORT}`);
    });
  } catch (error) {
    console.error(" Database Connection Failed");
    console.error(error);
  }
}

startServer();