import {
  createRestaurant,
  getRestaurants,
  getRestaurantById,
} from "../services/restaurant.service.js";

export const addRestaurant = async (
  req,
  res
) => {
  try {

    const restaurant =
      await createRestaurant(req.body);

    return res.status(201).json({
      success: true,
      data: restaurant,
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};

export const fetchRestaurants = async (
  req,
  res
) => {
  try {

    const {
      page,
      limit,
      search,
    } = req.query;

    const data =
      await getRestaurants({
        page,
        limit,
        search,
      });

    return res.status(200).json({
      success: true,
      ...data,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const fetchRestaurantById = async (
  req,
  res
) => {
  try {

    const restaurant =
      await getRestaurantById(
        req.params.id
      );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: restaurant,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};