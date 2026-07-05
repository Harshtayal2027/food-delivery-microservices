import pool from "../db/postgres.js";
import { producer } from "../config/kafka.js";

export const createOrderService = async ({
  userId,
  restaurantId,
  items,
}) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    let totalAmount = 0;

    for (const item of items) {
      totalAmount +=
        item.quantity * item.price;
    }

    // Create Order
    const orderResult =
      await client.query(
        `
        INSERT INTO orders
        (
          user_id,
          restaurant_id,
          total_amount
        )
        VALUES
        ($1, $2, $3)
        RETURNING *
        `,
        [
          userId,
          restaurantId,
          totalAmount,
        ]
      );

    const order =
      orderResult.rows[0];

    // Create Order Items
    for (const item of items) {
      await client.query(
        `
        INSERT INTO order_items
        (
          order_id,
          menu_item_id,
          quantity,
          price
        )
        VALUES
        ($1, $2, $3, $4)
        `,
        [
          order.id,
          item.menuItemId,
          item.quantity,
          item.price,
        ]
      );
    }

    await client.query("COMMIT");

    // Publish Kafka Event
    await producer.send({
      topic: "ORDER_CREATED",

      messages: [
        {
          value: JSON.stringify({
            orderId: order.id,
            userId,
            restaurantId,
            totalAmount,
            status: order.status,
            createdAt:
              order.created_at,
          }),
        },
      ],
    });

    console.log(
      "📤 ORDER_CREATED Event Published"
    );

    return order;

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
};
export const getOrdersService = async (userId) => {

  const result = await pool.query(
    `
    SELECT *
    FROM orders
    WHERE user_id = $1
    ORDER BY created_at DESC
    `,
    [userId]
  );

  return result.rows;
};

export const getOrderByIdService =
  async (id) => {

    const orderResult =
      await pool.query(
        `
        SELECT *
        FROM orders
        WHERE id = $1
        `,
        [id]
      );

    const order =
      orderResult.rows[0];

    if (!order) {
      throw new Error(
        "Order not found"
      );
    }

    const itemsResult =
      await pool.query(
        `
        SELECT *
        FROM order_items
        WHERE order_id = $1
        `,
        [id]
      );

    return {
      ...order,
      items:
        itemsResult.rows,
    };
  };

export const
updateOrderStatusService =
  async (
    id,
    status
  ) => {

    const result =
      await pool.query(
        `
        UPDATE orders
        SET status = $1
        WHERE id = $2
        RETURNING *
        `,
        [
          status,
          id,
        ]
      );

    if (
      result.rows.length === 0
    ) {
      throw new Error(
        "Order not found"
      );
    }

    return result.rows[0];
  };