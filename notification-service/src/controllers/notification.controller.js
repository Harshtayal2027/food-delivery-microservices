import {
  createNotificationService,
  getNotificationsService,
  markAsReadService,
} from "../services/notification.service.js";

export const createNotification =
  async (req, res) => {

    try {

      const notification =
        await createNotificationService(
          req.body
        );

      res.status(201).json({
        success: true,
        data: notification,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  };

export const getNotifications =
  async (req, res) => {

    try {

      const notifications =
        await getNotificationsService(
          req.params.userId
        );

      res.json({
        success: true,
        data: notifications,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  };

export const markAsRead =
  async (req, res) => {

    try {

      const notification =
        await markAsReadService(
          req.params.id
        );

      res.json({
        success: true,
        data: notification,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  };