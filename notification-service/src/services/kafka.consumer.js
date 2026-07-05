import {
  consumer,
} from "../config/kafka.js";

import Notification
from "../models/notification.model.js";

export const startConsumer =
  async () => {

    await consumer.connect();

    console.log(
      "✅ Kafka Consumer Connected"
    );

    await consumer.subscribe({
      topic:
        "ORDER_CREATED",
    });

    console.log(
      "✅ Subscribed to ORDER_CREATED"
    );

    await consumer.run({
      eachMessage:
        async ({
          message,
        }) => {

          const data =
            JSON.parse(
              message.value
                .toString()
            );

          console.log(
            "📩 ORDER_CREATED",
            data
          );

          await Notification.create(
            {
              userId:
                data.userId,

              title:
                "Order Placed",

              message:
                `Order ${data.orderId} placed successfully.`,
            }
          );

          console.log(
            "🔔 Notification Saved"
          );
        },
    });
  };