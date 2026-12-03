import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import NewPassword from "./pages/NewPassword";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import OrderConfirmation from "./pages/OrderConfirmation";
import CustomBoard from "./pages/CustomBoard";
import ProductDetails from "./pages/ProductDetails";

import "./App.css";


function ComingSoon() {
  return (
    <div style={{
      padding: "100px 20px",
      textAlign: "center"
    }}>

      <h1>Coming Soon</h1>

      <p>This page is under development.</p>

      <Link to="/">Back to Home</Link>

    </div>
  );
}


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Homepage */}

        <Route path="/" element={<Home />} />

        {/* Authentication */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        <Route
          path="/new-password"
          element={<NewPassword />}
        />

        {/* Shop */}

        <Route path="/shop" element={<Shop />} />

        {/* Product Details */}

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        {/* Custom Board Designer */}

        <Route
          path="/custom-board"
          element={<CustomBoard />}
        />

        {/* Contact Us */}

        <Route path="/contact" element={<Contact />} />

        {/* Shopping Cart */}

        <Route path="/cart" element={<Cart />} />

        {/* Order Confirmation */}

        <Route
          path="/order-confirmation"
          element={<OrderConfirmation />}
        />

        {/* Unfinished Pages */}

        <Route path="*" element={<ComingSoon />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;