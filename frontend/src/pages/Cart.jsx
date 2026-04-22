import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

  const navigate = useNavigate();

  // 🔥 STATE
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // 🔄 FETCH CART FROM BACKEND
  useEffect(() => {
    fetch("http://127.0.0.1:5000/getCart", {
      headers: {
        "Authorization": localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(data => {
        const items = data.items || [];

        setCart(items);
        localStorage.setItem("cart", JSON.stringify(items));

        setLoaded(true);
      })
      .catch(err => console.log("Error fetching cart:", err));
  }, []);

  // 🔢 ✅ FIXED TOTAL (WITH QUANTITY)
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  // 💾 SAVE CART TO DB
  const saveCart = async (updatedCart) => {
    try {
      await fetch("http://127.0.0.1:5000/saveCart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": localStorage.getItem("token")
        },
        body: JSON.stringify({ items: updatedCart })
      });
    } catch (err) {
      console.log("Error saving cart:", err);
    }
  };

  // 🔄 SAVE ONLY AFTER LOAD
  useEffect(() => {
    if (loaded) {
      saveCart(cart);
    }
  }, [cart, loaded]);

  // ❌ REMOVE ITEM
  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // 🧹 CLEAR CART
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
    saveCart([]);
  };

  // ➕ INCREASE QUANTITY (BONUS 🔥)
  const increaseQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity =
      (updatedCart[index].quantity || 1) + 1;

    setCart(updatedCart);
  };

  // ➖ DECREASE QUANTITY
  const decreaseQty = (index) => {
    const updatedCart = [...cart];

    if ((updatedCart[index].quantity || 1) > 1) {
      updatedCart[index].quantity -= 1;
    }

    setCart(updatedCart);
  };

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-10 text-center">
        Your Cart
      </h1>

      <div className="max-w-3xl mx-auto">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">

          {/* EMPTY */}
          {cart.length === 0 ? (
            <p className="text-center text-gray-300">
              Cart is empty
            </p>
          ) : (
            cart.map((c, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-white/20 py-4"
              >

                {/* ITEM INFO */}
                <div>
                  <p className="font-semibold text-lg">
                    {c.name}
                  </p>

                  <p className="text-sm text-gray-300">
                    ₹{c.price} × {c.quantity || 1}
                  </p>

                  {/* 🔥 QUANTITY CONTROLS */}
                  <div className="flex items-center gap-3 mt-2">

                    <button
                      onClick={() => decreaseQty(i)}
                      className="w-8 h-8 rounded-full bg-white text-black font-bold"
                    >
                      −
                    </button>

                    <span className="font-bold">
                      {c.quantity || 1}
                    </span>

                    <button
                      onClick={() => increaseQty(i)}
                      className="w-8 h-8 rounded-full bg-white text-black font-bold"
                    >
                      +
                    </button>

                  </div>
                </div>

                {/* REMOVE */}
                <button
                  onClick={() => removeItem(i)}
                  className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 transition"
                >
                  Remove
                </button>

              </div>
            ))
          )}

          {/* TOTAL */}
          <h2 className="text-xl mt-6 font-bold text-right">
            Total = ₹{total}
          </h2>

          {/* BUY */}
          {cart.length > 0 && (
            <button
              onClick={() => navigate("/checkout")}
              className="mt-4 w-full py-3 rounded bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 transition"
            >
              Buy Now
            </button>
          )}

          {/* CLEAR */}
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="mt-4 w-full py-3 rounded bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition"
            >
              Clear Cart
            </button>
          )}

        </div>

      </div>

    </Layout>
  );
}

export default Cart;