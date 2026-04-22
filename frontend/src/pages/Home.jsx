import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white text-center px-4">

      {/* HERO */}
      <h1 className="text-6xl font-bold">
        COSTIFY
      </h1>

      <p className="text-lg mt-4 text-gray-200">
        Smart Expense Tracking System
      </p>

      <p className="mt-3 max-w-xl text-gray-300">
        Manage your electronic project costs easily.
        Track spending and calculate your budget efficiently.
      </p>

      <button
        onClick={() => navigate("/login")}
        className="mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600">
        Get Started
      </button>

      {/* FEATURES */}
      <div className="mt-16 grid md:grid-cols-3 gap-6">

        <div className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">
          <h3 className="text-xl font-bold">Browse Components</h3>
        </div>

        <div className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">
          <h3 className="text-xl font-bold">Add To Cart</h3>
        </div>

        <div className="bg-white/10 p-6 rounded-xl backdrop-blur border border-white/20">
          <h3 className="text-xl font-bold">Budget Calculator</h3>
        </div>

      </div>

    </div>
  );
}

export default Home;