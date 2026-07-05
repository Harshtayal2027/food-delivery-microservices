import {
  createAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
} from "../services/address.service.js";

export const addAddress = async (req, res) => {
  try {
    const address = await createAddress({
      userId: req.user.userId,
      ...req.body,
    });

    res.status(201).json({
      success: true,
      data: address,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const fetchAddresses = async (req, res) => {
  try {
    const addresses = await getAddresses(
      req.user.userId
    );

    res.status(200).json({
      success: true,
      data: addresses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const editAddress = async (req, res) => {
  try {
    const address = await updateAddress(
      req.params.id,
      req.user.userId,
      req.body
    );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    res.status(200).json({
      success: true,
      data: address,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const removeAddress = async (req, res) => {
  try {
    const address = await deleteAddress(
      req.params.id,
      req.user.userId
    );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Address deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};