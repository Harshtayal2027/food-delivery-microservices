import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5004/api",
});

export const getRestaurants = async () => {
  const res = await API.get("/restaurants");
  return res.data;
};

export const getRestaurant = async (id) => {
  const res = await API.get(`/restaurants/${id}`);
  return res.data;
};

export const getMenu = async (restaurantId) => {
  const res = await API.get(
    `/menu/restaurant/${restaurantId}`
  );

  return res.data;
};