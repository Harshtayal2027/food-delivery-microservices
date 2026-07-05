import express from "express";

import {
  addAddress,
  fetchAddresses,
  editAddress,
  removeAddress,
} from "../controllers/address.controller.js";

import {
  authenticate,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/",
  authenticate,
  addAddress
);

router.get(
  "/",
  authenticate,
  fetchAddresses
);

router.put(
  "/:id",
  authenticate,
  editAddress
);

router.delete(
  "/:id",
  authenticate,
  removeAddress
);

export default router;