import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import API from "../api/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      alert("Registration Successful ✅");

      console.log(response.data);

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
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
        min-h-[620px]
        grid
        md:grid-cols-[45%_55%]
        "
      >
        {/* Left */}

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

          <p className="text-center text-orange-100 mt-6 text-lg max-w-xs">
            Join thousands of food lovers and discover amazing restaurants.
          </p>

          <div className="text-6xl mt-10">
            🍔
          </div>
        </div>

        {/* Right */}

        <div
          className="
          flex
          flex-col
          justify-center
          px-12
          py-10
          "
        >
          <h2 className="text-4xl font-bold text-gray-800">
            Create Account 🚀
          </h2>

          <p className="text-gray-500 mt-3">
            Sign up and start ordering delicious food.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            <div>
              <label className="font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="
                w-full
                mt-2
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

            <div>
              <label className="font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="
                w-full
                mt-2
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

            <div>
              <label className="font-medium">
                Phone Number
              </label>

              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
                className="
                w-full
                mt-2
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

            <div>
              <label className="font-medium">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Create password"
                className="
                w-full
                mt-2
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
              hover:bg-orange-600
              text-white
              py-4
              rounded-2xl
              text-lg
              font-semibold
              transition
              "
            >
              Create Account
            </button>

          </form>

          <p className="text-center mt-6 text-gray-500">
            Already have an account?

            <Link
              to="/login"
              className="text-orange-500 ml-2 font-semibold"
            >
              Login
            </Link>

          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;