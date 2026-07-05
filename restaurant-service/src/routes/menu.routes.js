import express from "express";

import {
  addMenuItem,
  fetchMenu,
} from "../controllers/menu.controller.js";

const router = express.Router();

router.post(
  "/",
  addMenuItem
);

router.get(
  "/restaurant/:restaurantId",
  fetchMenu
);

export default router;