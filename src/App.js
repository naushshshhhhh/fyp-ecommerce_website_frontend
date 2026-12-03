import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import CustomBoard from './pages/CustomBoard';
import ProductDetails from './pages/ProductDetails';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import NewPassword from './pages/NewPassword';
import MyAccount from './pages/MyAccount';
import TrackOrders from './pages/TrackOrders';
import Wishlist from './pages/Wishlist';
import Addresses from './pages/Addresses';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import ManageProducts from './pages/ManageProducts';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ManageOrders from './pages/ManageOrders';
import SalesReport from './pages/SalesReport';
import UserPermissions from './pages/UserPermissions';
import './App.css';
function ComingSoon() {
  return <div style={{padding:'100px 20px',textAlign:'center'}}><h1>Coming Soon</h1><p>This page is under development.</p><Link to="/">Back to Home</Link></div>;
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/custom-board" element={<CustomBoard/>}/>
        <Route path="/product/:id" element={<ProductDetails/>}/>
        <Route path="/order-confirmation" element={<OrderConfirmation/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/reset-password" element={<ResetPassword/>}/>
        <Route path="/new-password" element={<NewPassword/>}/>
        <Route path="/account" element={<MyAccount/>}/>
        <Route path="/track-orders" element={<TrackOrders/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/addresses" element={<Addresses/>}/>
        {/* Admin pages share the layout and demo permission check. */}
        <Route path="/admin" element={<AdminLayout/>}>
          <Route index element={<AdminDashboard/>}/>
          <Route path="products" element={<ManageProducts/>}/>
          <Route path="products/add" element={<AddProduct/>}/>
          <Route path="products/edit/:id" element={<EditProduct/>}/>
          <Route path="orders" element={<ManageOrders/>}/>
          <Route path="sales" element={<SalesReport/>}/>
          <Route path="users" element={<UserPermissions/>}/>
        </Route>
        <Route path="*" element={<ComingSoon/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
