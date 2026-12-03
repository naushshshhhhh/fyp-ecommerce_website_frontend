import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const empty = { name: '', price: '', stock: '', category: 'Skimboards', status: 'Active', description: '', images: [] };

function AdminProductForm({ product, onSave }) {
  const [form, setForm] = useState(product || empty);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(false);

  function change(e) {
    setForm(old => ({ ...old, [e.target.name]: e.target.value }));
  }


  async function upload(e) {
    const files = Array.from(e.target.files);
    e.target.value = '';
    if (files.length + form.images.length > 4) {
      alert('You can upload up to 4 images.');
      return;
    }
    if (files.some(f => !['image/png', 'image/jpeg'].includes(f.type) || f.size > 5 * 1024 * 1024)) {
      alert('Choose PNG or JPG files under 5 MB each.');
      return;
    }
    setLoading(true);
    try {
      // Resize photos to keep the temporary browser database small.
      const images = await Promise.all(files.map(file => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const image = new Image();
          image.onerror = reject;
          image.onload = () => {
            try {
              const scale = Math.min(1, 900 / Math.max(image.width, image.height));
              const canvas = document.createElement('canvas');
              canvas.width = Math.max(1, Math.round(image.width * scale));
              canvas.height = Math.max(1, Math.round(image.height * scale));
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
              resolve(canvas.toDataURL('image/jpeg', 0.78));
            } catch (error) {
              reject(error);
            }
          };
          image.src = reader.result;
        };
        reader.readAsDataURL(file);
      })));
      setForm(old => ({ ...old, images: [...old.images, ...images].slice(0, 4) }));
    } catch {
      alert('Unable to read the image.');
    }
    finally {
      setLoading(false);
    }
  }

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim()) {
      alert('Enter a product name and description.');
      return;
    }
    if (!form.images.length) {
      alert('Please add at least one image.');
      return;
    }
    const updated = { ...form, name: form.name.trim(), price: Number(form.price), stock: Number(form.stock) };
    delete updated.sizes;
    onSave(updated);
  }

  return (
    <form className="admin-product-form" onSubmit={submit}>
      <section className="admin-card">
        <h2>Product Images</h2>
        <div className="admin-image-preview">{form.images.length ? <img src={form.images[Math.min(selected, form.images.length - 1)]} alt="Product preview" /> : <span>Upload a product image</span>}</div>
        <div className="admin-thumbnails">{form.images.map((img, i) => <button type="button" key={i} className={selected === i ? 'chosen' : ''} onClick={() => setSelected(i)}>
          <img src={img} alt={`View ${i + 1}`} />
        </button>)}</div>
        {form.images.length > 0 && <button type="button" className="admin-outline" onClick={() => {
          setForm(old => ({ ...old, images: old.images.filter((_, i) => i !== Math.min(selected, old.images.length - 1)) }));
          setSelected(0);
        }}>Remove Image</button>}
        <label className="admin-upload">+ Add Image<input type="file" accept="image/png,image/jpeg" multiple onChange={upload} disabled={loading} /></label>
        <p className="admin-note">Up to 4 images (PNG, JPG). First image is the main image.</p>
      </section>
      <section className="admin-card">
        <h2>Product Information</h2>
        <label>Product Name *<input name="name" value={form.name} onChange={change} required /></label>
        <div className="admin-form-row">
          <label>Price (SGD) *<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={change} required /></label>
          <label>Stock *<input name="stock" type="number" min="0" step="1" value={form.stock} onChange={change} required /></label>
        </div>
        <div className="admin-form-row">
          <label>Category<select name="category" value={form.category} onChange={change}>{['Skimboards', 'Supplies', 'Apparel'].map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Status<select name="status" value={form.status} onChange={change}>
            <option>Active</option>
            <option>Inactive</option>
          </select></label>
        </div>
        <label>Description *<textarea name="description" rows="5" value={form.description} onChange={change} required /></label>
        <div className="admin-form-actions">
          <Link to="/admin/products" className="admin-outline">Cancel</Link>
          <button className="admin-button" type="submit" disabled={loading}>{product ? 'Save Changes' : 'Add Product'}</button>
        </div>
      </section>
    </form>
  );
}
export default AdminProductForm;
