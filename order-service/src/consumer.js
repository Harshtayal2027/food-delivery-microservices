import kafka from "./config/kafka.js";

const consumer = kafka.consumer({
  groupId: "notification-group",
});

const run = async () => {

  await consumer.connect();

  await consumer.subscribe({
    topic: "ORDER_CREATED",
    fromBeginning: true,
  });

  console.log(
    "👂 Listening to ORDER_CREATED..."
  );

  await consumer.run({
    eachMessage:
      async ({ message }) => {

        const data = JSON.parse(
          message.value.toString()
        );

        console.log(
          "📩 ORDER RECEIVED:"
        );

        console.log(data);
      },
  });
};

run();