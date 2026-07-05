import {
  createOrderService,
  getOrdersService,
  getOrderByIdService,
  updateOrderStatusService,
} from "../services/order.service.js";

export const createOrder = async (req, res) => {
  try {

    const order = await createOrderService({
      userId: req.user.userId,
      restaurantId: req.body.restaurantId,
      items: req.body.items,
    });

    return res.status(201).json({
      success: true,
      data: order,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getOrders = async (req, res) => {
  try {

    const orders = await getOrdersService(
      req.user.userId
    );

    return res.status(200).json({
      success: true,
      data: orders,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getOrderById = async (req, res) => {
  try {

    const order = await getOrderByIdService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      data: order,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const updateOrderStatus = async (req, res) => {
  try {

    const order = await updateOrderStatusService(
      req.params.id,
      req.body.status
    );

    return res.status(200).json({
      success: true,
      data: order,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};