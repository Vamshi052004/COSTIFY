import Layout from "../components/Layout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // 🔢 CALCULATE TOTAL
  const total = cart.reduce((acc, c) => acc + Number(c.price), 0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🛒 PLACE ORDER
  const placeOrder = async () => {

    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all details");
      return;
    }

    try {

      const res = await fetch("http://127.0.0.1:5000/placeOrder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": localStorage.getItem("token")
        },
        body: JSON.stringify({
          items: cart,
          total: total
        })
      });

      const data = await res.json();

      if (data.message !== "Order Placed") {
        alert("Something went wrong");
        return;
      }

      alert("Order Placed Successfully ✅");

      // 🧹 CLEAR CART
      localStorage.removeItem("cart");

      // ✅ REACT NAVIGATION (BETTER)
      navigate("/orders");

    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-10 text-center">
        Checkout
      </h1>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">

        {/* 🧾 ORDER SUMMARY */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">

          <h2 className="text-xl font-bold mb-4">
            Order Summary
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-300">Cart is empty</p>
          ) : (
            cart.map((c, i) => (
              <div key={i}
                className="flex justify-between border-b border-white/20 py-2">

                <span>{c.name}</span>
                <span>₹{c.price}</span>

              </div>
            ))
          )}

          <h3 className="text-xl mt-6 font-bold text-right">
            Total = ₹{total}
          </h3>

        </div>

        {/* 🧍 USER DETAILS */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">

          <h2 className="text-xl font-bold mb-4">
            Delivery Details
          </h2>

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-white/20 outline-none"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-white/20 outline-none"
          />

          <textarea
            name="address"
            placeholder="Address"
            onChange={handleChange}
            className="w-full p-3 mb-3 rounded bg-white/20 outline-none"
          />

          <button
            onClick={placeOrder}
            className="w-full py-3 rounded bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 transition">
            Place Order
          </button>

        </div>

      </div>

    </Layout>
  );
}

export default Checkout;