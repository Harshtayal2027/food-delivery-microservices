import pg from "pg";

const { Client } = pg;

const client = new Client({
  host: "localhost",
  port: 5433,
  user: "admin",
  password: "admin123",
  database: "food_delivery",
});

try {
  await client.connect();
  console.log("✅ Connected");
  await client.end();
} catch (err) {
  console.error(err);
}