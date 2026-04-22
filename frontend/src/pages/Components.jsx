import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Components() {

  const navigate = useNavigate();

  const [components, setComponents] = useState([]);
  const [search, setSearch] = useState("");
  const [editPrice, setEditPrice] = useState({});

  const role = localStorage.getItem("role");

  const fetchComponents = () => {
    fetch("http://127.0.0.1:5000/components")
      .then(res => res.json())
      .then(data => setComponents(data));
  };

  useEffect(() => {
    fetchComponents();
  }, []);

  let filtered = components.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const deleteComponent = async (id) => {
    await fetch(`http://127.0.0.1:5000/deleteComponent/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": localStorage.getItem("token")
      }
    });
    fetchComponents();
  };

  const updatePrice = async (id) => {
    await fetch(`http://127.0.0.1:5000/updateComponent/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": localStorage.getItem("token")
      },
      body: JSON.stringify({
        price: editPrice[id]
      })
    });
    fetchComponents();
  };

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-8 text-center">
        Components
      </h1>

      <div className="flex justify-between mb-6">

        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 rounded bg-white/20 border border-white/30 w-80"
        />

        {role === "admin" && (
          <button
            onClick={() => navigate("/addcomponent")}
            className="px-5 py-2 rounded bg-gradient-to-r from-green-500 to-teal-600">
            + Add
          </button>
        )}

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {filtered.map((c) => (

          <div key={c._id}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl">

            <h2 className="text-lg font-semibold">
              {c.name}
            </h2>

            <p className="text-gray-300 text-sm">
              {c.category}
            </p>

            <div className="flex justify-between items-center mt-4">

              {/* USER */}
              {role !== "admin" && (
                <>
                  <span className="text-pink-300 font-bold">
                    ₹{c.price}
                  </span>

                  <button
                    onClick={() => navigate("/details", { state: c })}
                    className="px-4 py-2 rounded bg-gradient-to-r from-blue-500 to-purple-600">
                    View
                  </button>
                </>
              )}

              {/* ADMIN */}
              {role === "admin" && (
                <div className="flex gap-2">

                  <input
                    type="number"
                    placeholder={c.price}
                    onChange={(e) =>
                      setEditPrice({
                        ...editPrice,
                        [c._id]: e.target.value
                      })
                    }
                    className="p-2 w-20 rounded bg-white/20 border border-white/30"
                  />

                  <button
                    onClick={() => updatePrice(c._id)}
                    className="px-3 py-1 bg-yellow-500 rounded">
                    Edit
                  </button>

                  <button
                    onClick={() => deleteComponent(c._id)}
                    className="px-3 py-1 bg-red-500 rounded">
                    Delete
                  </button>

                </div>
              )}

            </div>

          </div>

        ))}

      </div>

    </Layout>
  );
}

export default Components;