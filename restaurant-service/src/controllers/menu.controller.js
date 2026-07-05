import {
  createMenuItem,
  getMenuByRestaurant,
} from "../services/menu.service.js";

export const addMenuItem =
  async (req, res) => {

    try {

      const item =
        await createMenuItem(
          req.body
        );

      return res.status(201).json({
        success: true,
        data: item,
      });

    } catch (error) {

      return res.status(400).json({
        success: false,
        message: error.message,
      });

    }
  };

export const fetchMenu =
  async (req, res) => {

    try {

      const menu =
        await getMenuByRestaurant(
          req.params.restaurantId
        );

      return res.status(200).json({
        success: true,
        data: menu,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  };