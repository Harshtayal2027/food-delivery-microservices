import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectMongo
from "./config/mongo.js";

import {
  startConsumer,
}
from "./services/kafka.consumer.js";

const PORT =
  process.env.PORT || 5003;

const startServer =
  async () => {
    try {

      await connectMongo();

      try {
        await startConsumer();

      } catch (error) {
        console.log(
          "⚠️ Kafka not running. Continuing..."
        );
      }

      app.listen(
        PORT,
        () => {
          console.log(
            `🚀 Notification Service running on ${PORT}`
          );
        }
      );

    } catch (error) {
      console.log(error);
    }
  };

startServer();