import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectMongo from "./config/mongo.js";
import redisClient from "./config/redis.js";

const PORT = process.env.PORT || 5004;

const startServer = async () => {
  try {
    await connectMongo();

    await redisClient.connect();

    app.listen(PORT, () => {
      console.log(
        `🚀 Restaurant Service running on ${PORT}`
      );
    });

  } catch (error) {
    console.log(error);
  }
};

startServer();