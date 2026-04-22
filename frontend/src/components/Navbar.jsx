import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-gradient-to-r from-red-500 to-purple-800 shadow-md fixed w-full top-0 z-50 text-white">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/dashboard")}
          className="text-2xl font-bold cursor-pointer">
          COSTIFY
        </h1>

        {/* MENU */}
        <div className="flex gap-6 items-center">

          <button onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>

          {/* 👤 USER MENU */}
          {role !== "admin" && (
            <>
              <button onClick={() => navigate("/components")}>
                Components
              </button>

              <button onClick={() => navigate("/cart")}>
                Cart
              </button>

              <button onClick={() => navigate("/budget")}>
                Budget
              </button>

              {/* 🔥 NEW BUTTON */}
              <button
                onClick={() => navigate("/orders")}
                className="font-semibold text-yellow-300">
                My Orders
              </button>
            </>
          )}

          {/* 👑 ADMIN MENU */}
          {role === "admin" && (
            <>
              <button onClick={() => navigate("/components")}>
                Manage Components
              </button>

              <button
                onClick={() => navigate("/admin")}
                className="font-semibold text-yellow-300">
                Admin Dashboard
              </button>
            </>
          )}

          {/* LOGOUT */}
          <button
            onClick={logout}
            className="text-red-200 hover:text-white">
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

export default Navbar;