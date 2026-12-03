import React from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import AdminProductForm from '../components/AdminProductForm';
function AddProduct() {
  const { setProducts } = useOutletContext();
  const navigate = useNavigate();
  function save(product) {
    const saved = setProducts(old => [...old, { ...product, id: Date.now().toString() }]);
    if (saved) navigate('/admin/products');
  }
  return <>
    <Link className="admin-back" to="/admin/products">← Back to Products</Link>
    <h1>Add Product</h1>
    <p className="admin-subtitle">Add a new product to your store.</p>
    <AdminProductForm onSave={save} />
  </>;
}
export default AddProduct;
