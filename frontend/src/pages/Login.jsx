import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import API from "../api/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      console.log(res.data);

      localStorage.setItem(
        "token",
        res.data.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.data.user)
      );

      alert("Login Successful");

      navigate("/restaurants");

    } catch (err) {
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-orange-50
      via-white
      to-orange-100
      flex
      items-center
      justify-center
      px-6
      py-8
      "
    >
      <div
        className="
        bg-white
        rounded-[32px]
        shadow-2xl
        overflow-hidden
        w-full
        max-w-5xl
        min-h-[580px]
        grid
        md:grid-cols-[45%_55%]
        "
      >
        {/* Left Side */}
        <div
          className="
          bg-orange-500
          text-white
          flex
          flex-col
          justify-center
          items-center
          p-12
          "
        >
          <FaUtensils className="text-5xl mb-5" />

          <h1 className="text-4xl font-bold">
            FoodHub
          </h1>

          <p
            className="
            text-center
            text-orange-100
            mt-6
            max-w-xs
            text-lg
            "
          >
            Discover amazing restaurants and get
            your favorite meals delivered instantly.
          </p>

          <div className="text-6xl mt-10">
            🍕
          </div>
        </div>

        {/* Right Side */}
        <div
          className="
          flex
          flex-col
          justify-center
          px-12
          py-10
          "
        >
          <h2
            className="
            text-4xl
            font-bold
            text-gray-800
            "
          >
            Welcome Back 👋
          </h2>

          <p
            className="
            text-gray-500
            mt-3
            text-lg
            "
          >
            Sign in to continue your food journey.
          </p>

          <form
            onSubmit={handleSubmit}
            className="
            mt-10
            space-y-6
            "
          >
            <div className="space-y-2">
              <label className="text-gray-700 font-medium">
                Email Address
              </label>

              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="
                w-full
                border-2
                border-gray-200
                rounded-2xl
                px-5
                py-4
                outline-none
                focus:border-orange-500
                "
              />
            </div>

            <div className="space-y-2">
              <label className="text-gray-700 font-medium">
                Password
              </label>

              <input
                type="password"
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="
                w-full
                border-2
                border-gray-200
                rounded-2xl
                px-5
                py-4
                outline-none
                focus:border-orange-500
                "
              />
            </div>

            <button
              type="submit"
              className="
              w-full
              bg-orange-500
              text-white
              py-4
              rounded-2xl
              text-lg
              font-semibold
              hover:bg-orange-600
              transition
              "
            >
              Login
            </button>
          </form>

          <p
            className="
            text-center
            text-gray-500
            mt-8
            "
          >
            Don't have an account?

            <Link
              to="/register"
              className="
              text-orange-500
              font-semibold
              ml-2
              hover:underline
              "
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;