import mongoose from "mongoose";
import Restaurant from "../src/models/restaurant.model.js";
import MenuItem from "../src/models/menu.model.js";

await mongoose.connect(
  "mongodb://localhost:27017/food_delivery_restaurants"
);

console.log("MongoDB Connected");

// Clear old data

await Restaurant.deleteMany({});
await MenuItem.deleteMany({});

console.log("Old Data Deleted");

// =======================
// Restaurants
// =======================

const restaurants = await Restaurant.insertMany([
  {
    name: "Pizza Palace",
    description: "Authentic Italian Pizza",
    cuisines: ["Italian", "Pizza"],
    rating: 4.8,
    address: {
      street: "Sector 62",
      city: "Noida",
      state: "UP",
      pincode: "201301",
    },
  },
  {
    name: "Burger Hub",
    description: "Juicy Burgers",
    cuisines: ["Burger", "Fast Food"],
    rating: 4.6,
    address: {
      street: "Connaught Place",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
    },
  },
  {
    name: "Spice Garden",
    description: "North Indian Restaurant",
    cuisines: ["Indian"],
    rating: 4.7,
    address: {
      street: "MG Road",
      city: "Gurgaon",
      state: "Haryana",
      pincode: "122001",
    },
  },
  {
    name: "Chinese Wok",
    description: "Chinese Cuisine",
    cuisines: ["Chinese"],
    rating: 4.5,
    address: {
      street: "Sector 18",
      city: "Noida",
      state: "UP",
      pincode: "201301",
    },
  },
  {
    name: "Healthy Bowl",
    description: "Healthy Food",
    cuisines: ["Healthy"],
    rating: 4.9,
    address: {
      street: "Cyber City",
      city: "Gurgaon",
      state: "Haryana",
      pincode: "122002",
    },
  },
  {
    name: "Taco Fiesta",
    description: "Mexican Food",
    cuisines: ["Mexican"],
    rating: 4.4,
    address: {
      street: "Rajouri Garden",
      city: "Delhi",
      state: "Delhi",
      pincode: "110027",
    },
  },
]);

console.log("Restaurants Added");

const pizza = restaurants[0];
const burger = restaurants[1];
const indian = restaurants[2];
const chinese = restaurants[3];
const healthy = restaurants[4];
const taco = restaurants[5];

await MenuItem.insertMany([

  // ================= Pizza Palace =================

  {
    restaurantId: pizza._id,
    category: "Pizza",
    name: "Margherita Pizza",
    description: "Classic cheese pizza",
    price: 249,
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  },
  {
    restaurantId: pizza._id,
    category: "Pizza",
    name: "Farmhouse Pizza",
    description: "Loaded with vegetables",
    price: 349,
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  },
  {
    restaurantId: pizza._id,
    category: "Sides",
    name: "Garlic Bread",
    description: "Cheesy garlic bread",
    price: 149,
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
  },
  {
    restaurantId: pizza._id,
    category: "Drink",
    name: "Coke",
    description: "500ml",
    price: 60,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: pizza._id,
    category: "Dessert",
    name: "Brownie",
    description: "Chocolate brownie",
    price: 120,
    isVeg: true,
    imageUrl: "",
  },

  // ================= Burger Hub =================

  {
    restaurantId: burger._id,
    category: "Burger",
    name: "Veg Burger",
    description: "Loaded veg burger",
    price: 179,
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
    restaurantId: burger._id,
    category: "Burger",
    name: "Chicken Burger",
    description: "Grilled chicken burger",
    price: 229,
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
    restaurantId: burger._id,
    category: "Sides",
    name: "French Fries",
    description: "Crispy fries",
    price: 99,
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1576107232684-1279f390859f",
  },
  {
    restaurantId: burger._id,
    category: "Drink",
    name: "Pepsi",
    description: "500ml",
    price: 60,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: burger._id,
    category: "Dessert",
    name: "Ice Cream",
    description: "Vanilla",
    price: 80,
    isVeg: true,
    imageUrl: "",
  },

  // ================= Spice Garden =================

  {
    restaurantId: indian._id,
    category: "Main Course",
    name: "Paneer Butter Masala",
    description: "Creamy paneer curry",
    price: 299,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: indian._id,
    category: "Main Course",
    name: "Butter Chicken",
    description: "Rich butter chicken",
    price: 379,
    isVeg: false,
    imageUrl: "",
  },
  {
    restaurantId: indian._id,
    category: "Bread",
    name: "Butter Naan",
    description: "Fresh naan",
    price: 45,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: indian._id,
    category: "Rice",
    name: "Jeera Rice",
    description: "Basmati rice",
    price: 149,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: indian._id,
    category: "Drink",
    name: "Sweet Lassi",
    description: "Punjabi Lassi",
    price: 70,
    isVeg: true,
    imageUrl: "",
  },

  // ================= Chinese Wok =================

  {
    restaurantId: chinese._id,
    category: "Noodles",
    name: "Hakka Noodles",
    description: "Veg noodles",
    price: 199,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: chinese._id,
    category: "Rice",
    name: "Fried Rice",
    description: "Veg fried rice",
    price: 199,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: chinese._id,
    category: "Starter",
    name: "Spring Roll",
    description: "Crispy rolls",
    price: 169,
    isVeg: true,
    imageUrl: "",
  },

  // ================= Healthy Bowl =================

  {
    restaurantId: healthy._id,
    category: "Salad",
    name: "Greek Salad",
    description: "Healthy salad",
    price: 249,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: healthy._id,
    category: "Bowl",
    name: "Protein Bowl",
    description: "High protein meal",
    price: 349,
    isVeg: false,
    imageUrl: "",
  },
  {
    restaurantId: healthy._id,
    category: "Smoothie",
    name: "Mango Smoothie",
    description: "Fresh mango",
    price: 179,
    isVeg: true,
    imageUrl: "",
  },

  // ================= Taco Fiesta =================

  {
    restaurantId: taco._id,
    category: "Taco",
    name: "Veg Taco",
    description: "Mexican taco",
    price: 199,
    isVeg: true,
    imageUrl: "",
  },
  {
    restaurantId: taco._id,
    category: "Taco",
    name: "Chicken Taco",
    description: "Chicken taco",
    price: 249,
    isVeg: false,
    imageUrl: "",
  },
  {
    restaurantId: taco._id,
    category: "Nachos",
    name: "Loaded Nachos",
    description: "Cheesy nachos",
    price: 189,
    isVeg: true,
    imageUrl: "",
  }

]);

console.log("Menu Items Added");

console.log("Database Seeded Successfully");

await mongoose.disconnect();

process.exit(0);