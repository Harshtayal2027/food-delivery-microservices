import express from "express";

import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/order.controller.js";

import {
  authenticate,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/",
  authenticate,
  createOrder
);

router.get(
  "/",
  authenticate,
  getOrders
);

router.get(
  "/:id",
  authenticate,
  getOrderById
);

router.patch(
  "/:id/status",
  authenticate,
  updateOrderStatus
);

export default router;