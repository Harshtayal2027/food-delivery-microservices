import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../db/postgres.js";

export const registerUser = async ({
  name,
  email,
  phone,
  password,
}) => {
  const existingUser = await pool.query(
    `
    SELECT id
    FROM users
    WHERE email = $1
       OR phone = $2
    `,
    [email, phone]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(
    password,
    10
  );

  const result = await pool.query(
    `
    INSERT INTO users
    (
      name,
      email,
      phone,
      password_hash
    )
    VALUES
    (
      $1,
      $2,
      $3,
      $4
    )
    RETURNING
      id,
      name,
      email,
      phone,
      role
    `,
    [
      name,
      email,
      phone,
      hashedPassword,
    ]
  );

  return result.rows[0];
};

export const loginUser = async ({
  email,
  password,
}) => {
  const result = await pool.query(
    `
    SELECT *
    FROM users
    WHERE email = $1
    `,
    [email]
  );

  const user = result.rows[0];

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};