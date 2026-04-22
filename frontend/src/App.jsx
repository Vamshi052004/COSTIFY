import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Components from "./pages/Components";
import ComponentDetails from "./pages/ComponentDetails";
import Cart from "./pages/Cart";
import Budget from "./pages/Budget";
import AddComponent from "./pages/AddComponent";
import Admin from "./pages/Admin";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/components" element={<Components />} />
        <Route path="/details" element={<ComponentDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/addcomponent" element={<AddComponent />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<MyOrders />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;