import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getRestaurants } from "../services/restaurant.service";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      const res = await getRestaurants();
      setRestaurants(res.restaurants);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">

        <div className="max-w-7xl mx-auto px-6 py-12">

          <h1 className="text-5xl font-bold text-gray-800">
            Restaurants Near You
          </h1>

          <p className="text-gray-500 text-lg mt-3">
            Discover delicious meals.
          </p>

          <div className="mt-10">

            <input
              type="text"
              placeholder="Search restaurants..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
              w-full
              md:w-[500px]
              bg-white
              border
              border-gray-300
              rounded-2xl
              px-6
              py-4
              text-lg
              outline-none
              focus:border-orange-500
              "
            />

          </div>

          <div
            className="
            grid
            sm:grid-cols-2
            lg:grid-cols-3
            gap-8
            mt-14
            "
          >

            {filteredRestaurants.map((restaurant) => (

              <div
                key={restaurant._id}
                className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-md
                hover:shadow-xl
                transition
                "
              >

                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                  alt={restaurant.name}
                  className="
                  w-full
                  h-56
                  object-cover
                  "
                />

                <div className="p-6">

                  <div className="flex justify-between">

                    <div>

                      <h2 className="text-2xl font-bold">
                        {restaurant.name}
                      </h2>

                      <p className="text-gray-500 mt-2">
                        {restaurant.cuisines.join(", ")}
                      </p>

                    </div>

                    <div
                      className="
                      bg-green-500
                      text-white
                      px-3
                      py-1
                      rounded-xl
                      "
                    >
                      {restaurant.rating}
                    </div>

                  </div>

                  <p className="text-gray-500 mt-4">
                    {restaurant.description}
                  </p>

                  <div className="mt-6">

                    <Link
                      to={`/restaurants/${restaurant._id}`}
                      className="
                      w-full
                      block
                      text-center
                      bg-orange-500
                      text-white
                      py-3
                      rounded-xl
                      hover:bg-orange-600
                      "
                    >
                      View Menu
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </>
  );
}

export default Restaurants;