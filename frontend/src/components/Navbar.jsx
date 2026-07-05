import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaUtensils,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const active = (path) =>
    location.pathname.startsWith(path)
      ? "text-orange-500 font-semibold"
      : "text-gray-700";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

    window.location.reload();
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <FaUtensils className="text-4xl text-orange-500" />

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              FoodHub
            </h1>

            <p className="text-xs text-gray-500">
              Food Delivery
            </p>

          </div>

        </Link>

        {/* Center */}

        <div className="flex items-center gap-10 text-lg">

          <Link
            to="/"
            className={`${active("/")} hover:text-orange-500 transition`}
          >
            Home
          </Link>

          <Link
            to="/restaurants"
            className={`${active("/restaurants")} hover:text-orange-500 transition`}
          >
            Restaurants
          </Link>

          <Link
            to="/orders"
            className={`${active("/orders")} hover:text-orange-500 transition`}
          >
            Orders
          </Link>

        </div>

        {/* Right */}

        <div className="flex items-center gap-8">

          {/* Cart */}

          <Link
            to="/cart"
            className="relative"
          >
            <FaShoppingCart className="text-3xl text-gray-700 hover:text-orange-500 transition" />

            {totalItems > 0 && (

              <span
                className="
                absolute
                -top-2
                -right-3
                bg-orange-500
                text-white
                w-6
                h-6
                rounded-full
                text-sm
                flex
                items-center
                justify-center
                font-bold
                "
              >
                {totalItems}
              </span>

            )}

          </Link>

          {/* Login / Profile */}

          {!user ? (

            <Link
              to="/login"
              className="
              flex
              items-center
              gap-2
              bg-orange-500
              text-white
              px-5
              py-2.5
              rounded-xl
              hover:bg-orange-600
              transition
              "
            >
              <FaUserCircle className="text-xl" />

              Login

            </Link>

          ) : (

            <div className="relative">

              <button
                onClick={() => setOpen(!open)}
                className="
                w-11
                h-11
                rounded-full
                bg-orange-500
                text-white
                font-bold
                text-lg
                flex
                items-center
                justify-center
                "
              >
                {user.name.charAt(0).toUpperCase()}
              </button>

              {open && (

                <div
                  className="
                  absolute
                  right-0
                  mt-3
                  w-64
                  bg-white
                  rounded-2xl
                  shadow-xl
                  p-5
                  "
                >

                  <h2 className="font-bold text-lg">
                    {user.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {user.email}
                  </p>

                  <hr className="my-4" />

                  <Link
                    to="/orders"
                    className="
                    block
                    py-2
                    hover:text-orange-500
                    "
                    onClick={() => setOpen(false)}
                  >
                    My Orders
                  </Link>

                  <button
                    onClick={logout}
                    className="
                    w-full
                    mt-3
                    bg-red-500
                    text-white
                    py-2
                    rounded-xl
                    hover:bg-red-600
                    transition
                    "
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;