import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    cuisines: [
      {
        type: String,
      },
    ],

    rating: {
      type: Number,
      default: 0,
    },

    address: {
      street: String,
      city: String,
      state: String,
      pincode: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

restaurantSchema.index({
  name: "text",
});

const Restaurant = mongoose.model(
  "Restaurant",
  restaurantSchema
);

export default Restaurant;