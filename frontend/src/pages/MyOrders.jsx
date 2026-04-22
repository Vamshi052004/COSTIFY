import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { CheckCircle, Truck, Clock } from "lucide-react";

function MyOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/myOrders", {
      headers: {
        "Authorization": localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-8 text-center">
        My Orders
      </h1>

      <div className="max-w-4xl mx-auto space-y-6">

        {/* 🟡 EMPTY STATE */}
        {orders.length === 0 && (
          <div className="text-center text-gray-300">
            No orders found
          </div>
        )}

        {orders.map((o) => (

          <div
            key={o._id}
            className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-lg"
          >

            {/* 🔥 STATUS */}
            <div className="flex items-center justify-between mb-4">

              <div className="flex items-center gap-2">

                {o.status === "Pending" && (
                  <Clock className="text-yellow-400" size={20} />
                )}
                {o.status === "Shipped" && (
                  <Truck className="text-blue-400" size={20} />
                )}
                {o.status === "Delivered" && (
                  <CheckCircle className="text-green-400" size={20} />
                )}

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold
                  ${
                    o.status === "Delivered"
                      ? "bg-green-500/20 text-green-400"
                      : o.status === "Shipped"
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {o.status}
                </span>

              </div>

              {/* 🆔 OPTIONAL ORDER ID */}
              <span className="text-xs text-gray-400">
                #{o._id.slice(-5)}
              </span>

            </div>

            {/* 📦 ITEMS */}
            <div className="space-y-2">

              {o.items.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between border-b border-white/10 pb-2"
                >
                  <span>{item.name}</span>
                  <span className="font-semibold">
                    ₹{item.price}
                  </span>
                </div>
              ))}

            </div>

            {/* 💰 TOTAL */}
            <div className="mt-4 text-right text-lg font-bold text-green-400">
              Total = ₹{o.total}
            </div>

          </div>

        ))}

      </div>

    </Layout>
  );
}

export default MyOrders;