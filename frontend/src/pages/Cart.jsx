import Navbar from "../components/Navbar";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";

import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems } = useCart();

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen py-10">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-gray-800 mb-10">
            My Cart
          </h1>

          {cartItems.length === 0 ? (

            <div
              className="
              bg-white
              rounded-3xl
              shadow-md
              py-24
              text-center
              "
            >

              <h2 className="text-4xl font-bold text-gray-700">
                Your Cart is Empty
              </h2>

              <p className="text-gray-500 mt-4 text-lg">
                Add delicious food from restaurants.
              </p>

            </div>

          ) : (

            <div className="grid lg:grid-cols-3 gap-10">

              {/* Cart Items */}

              <div className="lg:col-span-2 space-y-6">

                {cartItems.map((item) => (

                  <CartItem
                    key={item.id}
                    item={item}
                  />

                ))}

              </div>

              {/* Order Summary */}

              <OrderSummary />

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default Cart;