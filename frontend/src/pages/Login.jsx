import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });

    const data = await res.json();

    if (data.message === "success") {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      navigate("/dashboard");
    } else {
      alert("Invalid Login");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center text-white">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl w-96">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Login
        </h2>

        <form onSubmit={login} className="space-y-4">

          <input
            name="username"
            placeholder="Username"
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
            Login
          </button>

        </form>

        <p
          onClick={() => navigate("/register")}
          className="text-center mt-4 cursor-pointer text-sm">
          New User? Register
        </p>

      </div>

    </div>
  );
}

export default Login;