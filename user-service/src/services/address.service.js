import pool from "../db/postgres.js";

export const createAddress = async ({
  userId,
  label,
  street,
  city,
  state,
  pincode,
  is_default = false,
}) => {

  const result = await pool.query(
    `
    INSERT INTO addresses
    (
      user_id,
      label,
      street,
      city,
      state,
      pincode,
      is_default
    )
    VALUES
    (
      $1,$2,$3,$4,$5,$6,$7
    )
    RETURNING *
    `,
    [
      userId,
      label,
      street,
      city,
      state,
      pincode,
      is_default,
    ]
  );

  return result.rows[0];
};

export const getAddresses = async (
  userId
) => {

  const result = await pool.query(
    `
    SELECT *
    FROM addresses
    WHERE user_id = $1
    ORDER BY created_at DESC
    `,
    [userId]
  );

  return result.rows;
};

export const updateAddress = async (
  addressId,
  userId,
  data
) => {

  const {
    label,
    street,
    city,
    state,
    pincode,
    is_default,
  } = data;

  const result = await pool.query(
    `
    UPDATE addresses
    SET
      label = $1,
      street = $2,
      city = $3,
      state = $4,
      pincode = $5,
      is_default = $6
    WHERE id = $7
      AND user_id = $8
    RETURNING *
    `,
    [
      label,
      street,
      city,
      state,
      pincode,
      is_default,
      addressId,
      userId,
    ]
  );

  return result.rows[0];
};

export const deleteAddress = async (
  addressId,
  userId
) => {

  const result = await pool.query(
    `
    DELETE FROM addresses
    WHERE id = $1
      AND user_id = $2
    RETURNING *
    `,
    [
      addressId,
      userId,
    ]
  );

  return result.rows[0];
};