import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

// ==============================
// USER SERVICE
// ==============================

app.use(
  "/api/auth",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
    pathRewrite: (path) => "/api/auth" + path,
  })
);

app.use(
  "/api/users",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
    pathRewrite: (path) => "/api/users" + path,
  })
);

app.use(
  "/api/addresses",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
    pathRewrite: (path) => "/api/addresses" + path,
  })
);

// ==============================
// ORDER SERVICE
// ==============================

app.use(
  "/api/orders",
  createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
    pathRewrite: (path) => "/api/orders" + path,
  })
);

// ==============================
// NOTIFICATION SERVICE
// ==============================

app.use(
  "/api/notifications",
  createProxyMiddleware({
    target: "http://localhost:5003",
    changeOrigin: true,
    pathRewrite: (path) => "/api/notifications" + path,
  })
);

// ==============================
// RESTAURANT SERVICE
// ==============================

app.use(
  "/api/restaurants",
  createProxyMiddleware({
    target: "http://localhost:5004",
    changeOrigin: true,
    pathRewrite: (path) => "/api/restaurants" + path,
  })
);

app.use(
  "/api/menu",
  createProxyMiddleware({
    target: "http://localhost:5004",
    changeOrigin: true,
    pathRewrite: (path) => "/api/menu" + path,
  })
);

// ==============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Gateway Running 🚀",
  });
});

export default app;