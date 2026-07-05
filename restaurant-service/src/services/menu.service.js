import MenuItem from "../models/menu.model.js";

export const createMenuItem = async (
  data
) => {
  return await MenuItem.create(data);
};

export const getMenuByRestaurant =
  async (restaurantId) => {

    return await MenuItem.find({
      restaurantId,
    });
  };