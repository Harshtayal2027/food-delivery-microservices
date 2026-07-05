import Notification from "../models/notification.model.js";

export const createNotificationService =
  async ({
    userId,
    title,
    message,
  }) => {

    const notification =
      await Notification.create({
        userId,
        title,
        message,
      });

    return notification;
  };

export const getNotificationsService =
  async (userId) => {

    const notifications =
      await Notification.find({
        userId,
      })
        .sort({
          createdAt: -1,
        });

    return notifications;
  };

export const markAsReadService =
  async (id) => {

    const notification =
      await Notification.findByIdAndUpdate(
        id,
        {
          isRead: true,
        },
        {
          new: true,
        }
      );

    return notification;
  };