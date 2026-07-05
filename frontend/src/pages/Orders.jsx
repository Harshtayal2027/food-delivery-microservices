import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getOrders } from "../services/order.service";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {

      const res = await getOrders();

      setOrders(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen">

        <div className="max-w-6xl mx-auto py-10 px-6">

          <h1 className="text-5xl font-bold mb-10">
            My Orders
          </h1>

          {orders.length === 0 ? (

            <div className="text-center text-2xl">
              No Orders Yet
            </div>

          ) : (

            <div className="space-y-6">

              {orders.map((order) => (

                <div
                  key={order.id}
                  className="
                  bg-white
                  rounded-3xl
                  shadow-md
                  p-8
                  "
                >

                  <div className="flex justify-between">

                    <div>

                      <h2 className="text-2xl font-bold">
                        Order #{order.id}
                      </h2>

                      <p className="text-gray-500 mt-2">
                        Restaurant ID : {order.restaurant_id}
                      </p>

                    </div>

                    <div className="text-right">

                      <h2 className="text-2xl font-bold text-orange-500">
                        ₹{order.total_amount}
                      </h2>

                      <p className="text-gray-500 mt-2">
                        {order.status}
                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </>
  );
}

export default Orders;