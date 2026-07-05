console.log("✅ APP LOADED");
import express from "express";
import cors from "cors";
import helmet from "helmet";

import orderRoutes from "./routes/order.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Order Service Running 🚀",
  });
});
app.get("/debug", (req, res) => {
  res.json({
    service: "order-service"
  });
});

app.use(
  "/api/orders",
  orderRoutes
);

export default app;