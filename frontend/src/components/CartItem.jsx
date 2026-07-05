import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();

  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-md
      p-6
      flex
      gap-6
      hover:shadow-xl
      transition
      "
    >
      {/* Food Image */}

      <img
        src={item.image}
        alt={item.name}
        className="
        w-44
        h-36
        rounded-2xl
        object-cover
        "
      />

      {/* Food Details */}

      <div className="flex-1">

        <h2 className="text-2xl font-bold text-gray-800">
          {item.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {item.description}
        </p>

        <p className="text-gray-400 mt-2">
          {item.restaurantName}
        </p>

        <h3 className="text-2xl font-bold text-orange-500 mt-5">
          ₹{item.price}
        </h3>

      </div>

      {/* Quantity */}

      <div
        className="
        flex
        flex-col
        justify-between
        items-end
        "
      >
        <button
          onClick={() => removeItem(item.id)}
          className="
          text-red-500
          font-semibold
          hover:text-red-700
          transition
          "
        >
          Remove
        </button>

        <div
          className="
          flex
          items-center
          gap-4
          border
          border-gray-300
          rounded-xl
          px-4
          py-2
          "
        >
          <button
            onClick={() => decreaseQuantity(item.id)}
            className="
            w-8
            h-8
            rounded-lg
            bg-gray-100
            hover:bg-gray-200
            text-lg
            font-bold
            "
          >
            -
          </button>

          <span className="text-lg font-semibold w-6 text-center">
            {item.quantity}
          </span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="
            w-8
            h-8
            rounded-lg
            bg-orange-500
            text-white
            hover:bg-orange-600
            text-lg
            font-bold
            "
          >
            +
          </button>
        </div>

        <h3 className="text-2xl font-bold text-gray-800">
          ₹{item.price * item.quantity}
        </h3>
      </div>
    </div>
  );
}

export default CartItem;