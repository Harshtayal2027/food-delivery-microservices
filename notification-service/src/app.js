import express from "express";
import cors from "cors";
import helmet from "helmet";

import notificationRoutes
from "./routes/notification.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(
  "/api/notifications",
  notificationRoutes
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "Notification Service Running 🚀",
  });
});

export default app;