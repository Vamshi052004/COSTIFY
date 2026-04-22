import Layout from "../components/Layout";
import { useEffect, useState } from "react";

function Admin() {

  const [orders, setOrders] = useState([]);

  // 📥 FETCH ALL ORDERS
  const fetchOrders = () => {
    fetch("http://127.0.0.1:5000/allOrders", {
      headers: {
        "Authorization": localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔄 UPDATE ORDER STATUS
  const updateStatus = async (id, status) => {

    await fetch(`http://127.0.0.1:5000/updateOrder/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": localStorage.getItem("token")
      },
      body: JSON.stringify({ status })
    });

    fetchOrders(); // refresh UI
  };

  if (!orders) {
    return (
      <Layout>
        <h1 className="text-center mt-20 text-xl">Loading...</h1>
      </Layout>
    );
  }

  // 📊 CALCULATIONS
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalUsers = new Set(orders.map(o => o.username)).size;

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-10 text-center">
        Admin Dashboard
      </h1>

      {/* 🔥 SUMMARY CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">
          <h3>Total Users</h3>
          <h2 className="text-3xl font-bold">{totalUsers}</h2>
        </div>

        <div className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">
          <h3>Total Orders</h3>
          <h2 className="text-3xl font-bold">{totalOrders}</h2>
        </div>

        <div className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">
          <h3>Total Revenue</h3>
          <h2 className="text-3xl font-bold">₹{totalRevenue}</h2>
        </div>

      </div>

      {/* 📦 ORDERS LIST */}
      <div className="space-y-6">

        {orders.map((o) => (

          <div key={o._id}
            className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">

              <h2 className="text-xl font-semibold">
                {o.username}
              </h2>

              {/* STATUS DROPDOWN */}
              <select
                value={o.status}
                onChange={(e) => updateStatus(o._id, e.target.value)}
                className="bg-black/30 border border-white/20 p-2 rounded"
              >
                <option>Pending</option>
                <option>Shipped</option>
                <option>Delivered</option>
              </select>

            </div>

            {/* ITEMS */}
            {o.items.map((item, i) => (
              <div key={i}
                className="flex justify-between py-2 border-b border-white/10">

                <span>{item.name}</span>
                <span>₹{item.price}</span>

              </div>
            ))}

            {/* TOTAL */}
            <div className="text-right mt-3 font-bold text-green-400">
              Total = ₹{o.total}
            </div>

            {/* STATUS COLOR */}
            <div className="mt-2 text-sm">

              Status:
              <span className={
                o.status === "Delivered"
                  ? "text-green-400"
                  : o.status === "Shipped"
                    ? "text-blue-400"
                    : "text-yellow-400"
              }>
                {" " + o.status}
              </span>

            </div>

          </div>

        ))}

      </div>

    </Layout>
  );
}

export default Admin;