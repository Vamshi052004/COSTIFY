import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    name: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();

    await fetch("http://127.0.0.1:5000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });

    alert("Registration Successful");
    navigate("/login");
  };

  return (
    <div className="h-screen flex justify-center items-center text-white">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl w-96">

        <h1 className="text-3xl font-bold text-center mb-6">
          Register
        </h1>

        <form onSubmit={register} className="space-y-4">

          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/20 border border-white/30"
          />

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/20 border border-white/30"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/20 border border-white/30"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 rounded bg-white/20 border border-white/30"
          />

          <button className="w-full py-3 rounded bg-gradient-to-r from-pink-500 to-purple-600">
            Register
          </button>

        </form>

        <p className="text-center mt-4 text-sm">
          Already Registered?
          <span
            onClick={() => navigate("/login")}
            className="ml-1 cursor-pointer text-pink-300">
            Login
          </span>
        </p>

      </div>

    </div>
  );
}

export default Register;