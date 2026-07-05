import express from "express";
import cors from "cors";
import helmet from "helmet";

import restaurantRoutes from "./routes/restaurant.routes.js";
import menuRoutes
from "./routes/menu.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api/restaurants", restaurantRoutes);
app.use(
  "/api/menu",
  menuRoutes
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Restaurant Service Running 🚀",
  });
});

export default app;