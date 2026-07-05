import express from "express";

import {
  addRestaurant,
  fetchRestaurants,
  fetchRestaurantById,
} from "../controllers/restaurant.controller.js";

const router = express.Router();

router.post(
  "/",
  addRestaurant
);

router.get(
  "/",
  fetchRestaurants
);

router.get(
  "/:id",
  fetchRestaurantById
);

export default router;