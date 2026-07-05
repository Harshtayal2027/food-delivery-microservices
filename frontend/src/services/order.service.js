import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5002/api",
});

API.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {

    config.headers.Authorization =
      `Bearer ${token}`;

  }

  return config;

});

export const createOrder = async (data) => {

  const res =
    await API.post("/orders", data);

  return res.data;

};

export const getOrders = async () => {

  const res =
    await API.get("/orders");

  return res.data;

};