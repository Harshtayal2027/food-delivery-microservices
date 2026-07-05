import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import addressRoutes from "./routes/address.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use((req, res, next) => {
  console.log("Original URL:", req.originalUrl);
  next();
}); 

// Debug Logger
app.use((req, res, next) => {
  console.log(
    `[User Service] ${req.method} ${req.originalUrl}`
  );
  console.log("Body:", req.body);
  next();
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "User Service Running 🚀",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/addresses", addressRoutes);

export default app;