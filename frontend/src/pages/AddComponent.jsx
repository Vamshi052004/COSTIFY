import { useState } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

function AddComponent() {

  const navigate = useNavigate();

  const [component, setComponent] = useState({
    name: "",
    category: "",
    price: ""
  });

  const handleChange = (e) => {
    setComponent({
      ...component,
      [e.target.name]: e.target.value
    });
  };

  const add = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:5000/addComponent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": localStorage.getItem("token")
      },
      body: JSON.stringify(component)
    });

    const data = await res.json();

    if (data.message === "Access denied") {
      alert("Admin only access");
      return;
    }

    alert("Component Added");
    navigate("/components");
  };

  return (
    <Layout>

      <div className="flex justify-center">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl w-96 shadow-lg">

          <h1 className="text-3xl font-bold mb-6 text-center">
            Add Component
          </h1>

          <form onSubmit={add} className="space-y-4">

            <input
              name="name"
              placeholder="Component Name"
              onChange={handleChange}
              className="w-full p-3 rounded bg-white/20 border border-white/30 outline-none"
            />

            <input
              name="category"
              placeholder="Category"
              onChange={handleChange}
              className="w-full p-3 rounded bg-white/20 border border-white/30 outline-none"
            />

            <input
              name="price"
              placeholder="Price"
              onChange={handleChange}
              className="w-full p-3 rounded bg-white/20 border border-white/30 outline-none"
            />

            <button className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 font-semibold">
              Add Component
            </button>

          </form>

        </div>

      </div>

    </Layout>
  );
}

export default AddComponent;