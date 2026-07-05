import Restaurant from "../models/restaurant.model.js";
import redisClient from "../config/redis.js";

export const createRestaurant = async (data) => {
  const restaurant = await Restaurant.create(data);

  const keys = await redisClient.keys("restaurants:*");

  if (keys.length > 0) {
    await redisClient.del(keys);
  }

  return restaurant;
};

export const getRestaurants = async ({
  page = 1,
  limit = 10,
  search = "",
}) => {
  try {
    console.log("======================================");
    console.log("Connected DB:", Restaurant.db.name);
    console.log("Collection:", Restaurant.collection.name);
    console.log("Search:", search);
    console.log("======================================");

    const cacheKey = `restaurants:${page}:${limit}:${search}`;

    console.log("Cache Key:", cacheKey);

    // Disable Redis temporarily
    // const cached = await redisClient.get(cacheKey);
    //
    // if (cached) {
    //   console.log("⚡ Restaurants from Redis");
    //   return JSON.parse(cached);
    // }

    const query = search
      ? {
          $text: {
            $search: search,
          },
        }
      : {};

    console.log("Query:", query);

    const restaurants = await Restaurant.find(query);

    console.log("Restaurants Found:", restaurants.length);
    console.log(restaurants);

    const total = restaurants.length;

    const data = {
      restaurants,
      total,
    };

    // Disable Redis temporarily
    // await redisClient.set(
    //   cacheKey,
    //   JSON.stringify(data),
    //   { EX: 300 }
    // );

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getRestaurantById = async (id) => {
  try {
    console.log("Connected DB:", Restaurant.db.name);
    console.log("Collection:", Restaurant.collection.name);

    const restaurant = await Restaurant.findById(id);

    console.log("Restaurant:", restaurant);

    return restaurant;
  } catch (error) {
    console.error(error);
    throw error;
  }
};