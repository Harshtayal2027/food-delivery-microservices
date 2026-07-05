import { useCart } from "../context/CartContext";

function FoodCard({ item }) {
  const { addToCart } = useCart();

  return (
    <div
      className="
      bg-white
      rounded-3xl
      overflow-hidden
      shadow-md
      hover:shadow-xl
      hover:-translate-y-2
      transition-all
      duration-300
      "
    >
      {/* Food Image */}

      <img
        src={item.image}
        alt={item.name}
        className="
        w-full
        h-56
        object-cover
        "
      />

      {/* Content */}

      <div className="p-6">

        <div className="flex justify-between items-start">

          <div>

            <h3 className="text-2xl font-bold text-gray-800">
              {item.name}
            </h3>

            <p className="text-gray-500 mt-2">
              {item.description}
            </p>

          </div>

        </div>

        <div className="flex justify-between items-center mt-6">

          <div>

            <p className="text-2xl font-bold text-orange-500">
              ₹{item.price}
            </p>

            <p className="text-gray-400 text-sm mt-1">
              ⭐ {item.rating}
            </p>

          </div>

          <button
            onClick={() => addToCart(item)}
            className="
            bg-orange-500
            hover:bg-orange-600
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
            "
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
}

export default FoodCard;