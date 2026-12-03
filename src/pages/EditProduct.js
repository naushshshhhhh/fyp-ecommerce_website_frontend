import React from 'react';
import { Link, useNavigate, useParams, useOutletContext } from 'react-router-dom';
import AdminProductForm from '../components/AdminProductForm';
function EditProduct() {
  const { id } = useParams();
  const { products, setProducts } = useOutletContext();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  if (!product) return <>
    <h1>Product not found</h1>
    <Link to="/admin/products">Back to Products</Link>
  </>;
  function save(updated) {
    const saved = setProducts(old => old.map(p => p.id === id ? { ...updated, id } : p));
    if (saved) navigate('/admin/products');
  }
  return <>
    <Link className="admin-back" to="/admin/products">← Back to Products</Link>
    <h1>Edit Product</h1>
    <p className="admin-subtitle">Update product information, images and inventory.</p>
    <AdminProductForm key={id} product={product} onSave={save} />
  </>;
}
export default EditProduct;
