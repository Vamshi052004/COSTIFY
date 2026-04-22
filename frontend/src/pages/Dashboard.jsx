import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-10 text-center">
        Dashboard
      </h1>

      <div className="flex justify-center gap-6 flex-wrap">

        {/* USER */}
        {role !== "admin" && (
          <>
            <div
              onClick={() => navigate("/components")}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl cursor-pointer w-64 text-center hover:scale-105 transition">
              Components
            </div>

            <div
              onClick={() => navigate("/cart")}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl cursor-pointer w-64 text-center hover:scale-105 transition">
              Cart
            </div>

            <div
              onClick={() => navigate("/budget")}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl cursor-pointer w-64 text-center hover:scale-105 transition">
              Budget
            </div>
          </>
        )}

        {/* ADMIN */}
        {role === "admin" && (
          <>
            <div
              onClick={() => navigate("/components")}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl cursor-pointer w-64 text-center hover:scale-105 transition">
              Manage Components
            </div>

            <div
              onClick={() => navigate("/admin")}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-xl cursor-pointer w-64 text-center hover:scale-105 transition">
              Admin Dashboard
            </div>
          </>
        )}

      </div>

    </Layout>
  );
}

export default Dashboard;