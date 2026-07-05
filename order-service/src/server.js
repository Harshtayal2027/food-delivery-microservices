import app from "./app.js";
import pool from "./db/postgres.js";
import { producer }
from "./config/kafka.js";

const PORT =
  process.env.PORT || 5002;

const startServer =
  async () => {
    try {

      await pool.query(
        "SELECT NOW()"
      );

      console.log(
        "✅ PostgreSQL Connected"
      );

      await producer.connect();

      console.log(
        "✅ Kafka Producer Connected"
      );

      app.listen(
        PORT,
        () => {
          console.log(
            `🚀 Order Service running on ${PORT}`
          );
        }
      );

    } catch (error) {
      console.log(
        "❌ Server Startup Failed"
      );

      console.log(error);
    }
  };

startServer();