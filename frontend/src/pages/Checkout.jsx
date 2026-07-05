import Navbar from "../components/Navbar";
import OrderSummary from "../components/OrderSummary";

function Checkout() {

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen py-10">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-gray-800 mb-10">
            Checkout
          </h1>

          <div className="grid lg:grid-cols-3 gap-10">

            {/* Left */}

            <div className="lg:col-span-2">

              <div className="bg-white rounded-3xl shadow-md p-8">

                <h2 className="text-3xl font-bold mb-8">
                  Delivery Address
                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    placeholder="Full Name"
                    className="border rounded-xl p-4 outline-none focus:border-orange-500"
                  />

                  <input
                    type="text"
                    placeholder="Phone Number"
                    className="border rounded-xl p-4 outline-none focus:border-orange-500"
                  />

                  <input
                    type="text"
                    placeholder="City"
                    className="border rounded-xl p-4 outline-none focus:border-orange-500"
                  />

                  <input
                    type="text"
                    placeholder="State"
                    className="border rounded-xl p-4 outline-none focus:border-orange-500"
                  />

                  <input
                    type="text"
                    placeholder="Pincode"
                    className="border rounded-xl p-4 outline-none focus:border-orange-500"
                  />

                  <input
                    type="text"
                    placeholder="Landmark"
                    className="border rounded-xl p-4 outline-none focus:border-orange-500"
                  />

                </div>

                <textarea
                  rows="5"
                  placeholder="Full Address"
                  className="
                  w-full
                  border
                  rounded-xl
                  mt-6
                  p-4
                  outline-none
                  focus:border-orange-500
                  "
                />

              </div>

              <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

                <h2 className="text-3xl font-bold mb-8">
                  Payment Method
                </h2>

                <div className="space-y-5">

                  <label className="flex items-center gap-4 text-lg">

                    <input
                      type="radio"
                      name="payment"
                      defaultChecked
                    />

                    Cash on Delivery

                  </label>

                  <label className="flex items-center gap-4 text-lg">

                    <input
                      type="radio"
                      name="payment"
                    />

                    Credit / Debit Card

                  </label>

                  <label className="flex items-center gap-4 text-lg">

                    <input
                      type="radio"
                      name="payment"
                    />

                    UPI

                  </label>

                </div>

              </div>

            </div>

            {/* Right */}

            <OrderSummary />

          </div>

        </div>

      </div>

    </>
  );
}

export default Checkout;