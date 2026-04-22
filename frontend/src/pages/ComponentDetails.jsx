import Layout from "../components/Layout";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function ComponentDetails() {

  const { state } = useLocation();
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [quantity, setQuantity] = useState(1);

  // ❌ BLOCK ADMIN
  if (role === "admin") {
    return (
      <Layout>
        <div className="text-center mt-20">
          <h1 className="text-xl font-bold text-red-400">
            Admin cannot access this page
          </h1>

          <button
            onClick={() => navigate("/admin")}
            className="mt-6 px-6 py-2 rounded bg-gradient-to-r from-blue-500 to-purple-600">
            Go to Dashboard
          </button>
        </div>
      </Layout>
    );
  }

  // ➕ Increase
  const increaseQty = () => {
    setQuantity(prev => prev + 1);
  };

  // ➖ Decrease
  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  // ✅ ADD TO CART WITH QUANTITY
  const addCart = async () => {

    let cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    // include quantity in item
    const itemWithQty = {
      ...state,
      quantity: quantity
    };

    cart.push(itemWithQty);

    localStorage.setItem("cart", JSON.stringify(cart));

    try {
      await fetch("http://127.0.0.1:5000/saveCart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": localStorage.getItem("token")
        },
        body: JSON.stringify({ items: cart })
      });

      alert("Added to cart ✅");

    } catch (err) {
      console.log("Error saving cart:", err);
    }
  };

  return (
    <Layout>

      <div className="flex justify-center">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl w-96 text-center">

          <h2 className="text-2xl font-bold">
            {state.name}
          </h2>

          <p className="text-gray-300 mt-2">
            {state.category}
          </p>

          <h3 className="text-pink-300 text-2xl mt-4 font-bold">
            ₹{state.price}
          </h3>

          {/* 🔥 Quantity Selector */}
          <div className="flex justify-center items-center gap-4 mt-6">

            <button
              onClick={decreaseQty}
              className="w-10 h-10 rounded-full bg-white text-black text-xl font-bold">
              −
            </button>

            <span className="text-lg font-bold">
              {quantity}
            </span>

            <button
              onClick={increaseQty}
              className="w-10 h-10 rounded-full bg-white text-black text-xl font-bold">
              +
            </button>

          </div>

          {/* Add to Cart */}
          <button
            onClick={addCart}
            className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition">
            Add To Cart
          </button>

        </div>

      </div>

    </Layout>
  );
}

export default ComponentDetails;