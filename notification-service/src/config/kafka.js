import { Kafka } from "kafkajs";
import dotenv from "dotenv";

dotenv.config();

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: [process.env.KAFKA_BROKER],
});

export const consumer = kafka.consumer({
  groupId: "notification-group",
});

export const producer = kafka.producer();