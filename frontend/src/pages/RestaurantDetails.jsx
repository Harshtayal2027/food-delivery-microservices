import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";

import {
  getRestaurant,
  getMenu,
} from "../services/restaurant.service";

function RestaurantDetails() {

  const { id } = useParams();

  const [restaurant, setRestaurant] =
    useState(null);

  const [menu, setMenu] =
    useState([]);

  useEffect(() => {

    loadRestaurant();

  }, [id]);

  const loadRestaurant = async () => {

    try {

      const restaurantRes =
        await getRestaurant(id);

      setRestaurant(
        restaurantRes.data
      );

      const menuRes =
        await getMenu(id);

      setMenu(
        menuRes.data
      );

    } catch (err) {

      console.log(err);

    }

  };

  if (!restaurant) {

    return (
      <>
        <Navbar />

        <div className="text-center mt-20 text-2xl">
          Loading...
        </div>

      </>
    );

  }

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen">

        <div className="max-w-7xl mx-auto py-10 px-6">

          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80"
              alt={restaurant.name}
              className="w-full h-[380px] object-cover"
            />

            <div className="p-8">

              <h1 className="text-5xl font-bold">

                {restaurant.name}

              </h1>

              <div className="flex gap-8 mt-5 text-lg">

                <span>

                  ⭐ {restaurant.rating}

                </span>

                <span>

                  {restaurant.cuisines.join(", ")}

                </span>

              </div>

              <p className="mt-4 text-gray-500">

                {restaurant.description}

              </p>

            </div>

          </div>

          <h2 className="text-4xl font-bold mt-12 mb-8">

            Menu

          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {menu.map((item) => (

              <FoodCard
                key={item._id}
                item={{
                  id: item._id,
                  restaurantId:
                    restaurant._id,
                  restaurantName:
                    restaurant.name,
                  name: item.name,
                  description:
                    item.description,
                  category:
                    item.category,
                  price: item.price,
                  image:
                    item.imageUrl ||
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80",
                }}
              />

            ))}

          </div>

        </div>

      </div>

    </>
  );
}

export default RestaurantDetails;