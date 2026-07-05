import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/order.service";

function OrderSummary() {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    totalItems,
    clearCart,
  } = useCart();

  const deliveryCharge =
    subtotal > 0 ? 40 : 0;

  const gst =
    Math.round(subtotal * 0.05);

  const total =
    subtotal +
    deliveryCharge +
    gst;

  const handleCheckout = async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) {
        alert("Please Login");
        navigate("/login");
        return;
      }

      if (cartItems.length === 0) {
        alert("Cart is Empty");
        return;
      }

      const orderData = {
        restaurantId:
          cartItems[0].restaurantId,

        items: cartItems.map(
          (item) => ({
            menuItemId: item.id,
            quantity: item.quantity,
            price: item.price,
          })
        ),
      };

      const res =
        await createOrder(orderData);

      console.log(res);

      alert("Order Placed Successfully");

      clearCart();

      navigate("/orders");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Order Failed"
      );

    }
  };

  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-md
      p-8
      sticky
      top-28
      "
    >
      <h2 className="text-3xl font-bold mb-8">
        Order Summary
      </h2>

      <div className="space-y-5">

        <div className="flex justify-between">

          <span className="text-gray-600">
            Items
          </span>

          <span className="font-semibold">
            {totalItems}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-600">
            Subtotal
          </span>

          <span className="font-semibold">
            ₹{subtotal}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-600">
            Delivery
          </span>

          <span className="font-semibold">
            ₹{deliveryCharge}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-600">
            GST
          </span>

          <span className="font-semibold">
            ₹{gst}
          </span>

        </div>

      </div>

      <hr className="my-8" />

      <div className="flex justify-between">

        <h3 className="text-2xl font-bold">
          Total
        </h3>

        <h3 className="text-2xl font-bold text-orange-500">
          ₹{total}
        </h3>

      </div>

      <div className="mt-8">

        <input
          type="text"
          placeholder="Coupon Code"
          className="
          w-full
          border
          rounded-xl
          px-4
          py-3
          outline-none
          focus:border-orange-500
          "
        />

        <button
          className="
          w-full
          mt-4
          py-3
          rounded-xl
          bg-gray-200
          hover:bg-gray-300
          transition
          font-semibold
          "
        >
          Apply Coupon
        </button>

      </div>

      <button
        onClick={handleCheckout}
        className="
        w-full
        mt-8
        bg-orange-500
        hover:bg-orange-600
        transition
        text-white
        py-4
        rounded-xl
        text-lg
        font-semibold
        "
      >
        Proceed to Checkout
      </button>

    </div>
  );
}

export default OrderSummary;