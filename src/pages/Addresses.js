import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import AccountSidebar from '../components/AccountSidebar';
import './Account.css';

const emptyAddress = { label: '', name: '', phone: '', address: '', unit: '', postalCode: '' };

function Addresses() {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState(emptyAddress);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  function add() {
    setForm(emptyAddress);
    setEditId(null);
    setShowForm(true);
  }
  function edit(item) {
    setForm({ ...item });
    setEditId(item.id);
    setShowForm(true);
  }
  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }
  function save(event) {
    event.preventDefault();
    if (editId === null) {
      setAddresses([...addresses, { ...form, id: Date.now(), isDefault: addresses.length === 0 }]);
    } else {
      setAddresses(addresses.map(item => item.id === editId ? { ...item, ...form } : item));
    }
    setShowForm(false);
  }
  function remove(id) {
    if (!window.confirm('Delete this address?')) return;
    const remaining = addresses.filter(item => item.id !== id);
    if (remaining.length && !remaining.some(item => item.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true };
    }
    setAddresses(remaining);
    setShowForm(false);
  }
  function makeDefault(id) {
    setAddresses(addresses.map(item => ({ ...item, isDefault: item.id === id })));
  }
  return (
    <div className="account-page">
      <Navbar hideLogin />
      <main className="account-container">
        <h1>Addresses</h1><p>Manage your saved delivery addresses.</p>
        <div className="account-layout">
          <AccountSidebar />
          <div className="account-content">
            <section className="account-card">
              <div className="account-card-heading"><h2>My Addresses</h2><button className="account-pink-button" onClick={add}>+ Add New Address</button></div>
              {addresses.length === 0 && !showForm && <div className="account-empty"><h3>No saved addresses</h3><p>Add a delivery address to get started.</p></div>}
              {addresses.map(item => (
                <div className="saved-address" key={item.id}>
                  <div><h3>{item.label} {item.isDefault && <span className="default-address">Default</span>}</h3><p>{item.name}</p><p>{item.address} {item.unit}</p><p>Singapore {item.postalCode}</p><p>{item.phone}</p></div>
                  <div className="address-actions"><button className="account-outline-button" onClick={() => edit(item)}>Edit</button><button className="account-pink-button" onClick={() => remove(item.id)}>Delete</button>{!item.isDefault && <button className="account-outline-button" onClick={() => makeDefault(item.id)}>Set Default</button>}</div>
                </div>
              ))}
              {showForm && <form className="address-form" onSubmit={save}>
                <h2>{editId === null ? 'Add New Address' : 'Edit Address'}</h2>
                <div className="account-form">
                  <label htmlFor="address-label">Address Label</label><input id="address-label" name="label" placeholder="Home or Office" value={form.label} onChange={change} required />
                  <label htmlFor="address-name">Full Name</label><input id="address-name" name="name" value={form.name} onChange={change} required />
                  <label htmlFor="address-phone">Phone Number</label><input id="address-phone" name="phone" type="tel" value={form.phone} onChange={change} required />
                  <label htmlFor="address-street">Street Address</label><input id="address-street" name="address" value={form.address} onChange={change} required />
                  <label htmlFor="address-unit">Unit Number</label><input id="address-unit" name="unit" placeholder="#01-01" value={form.unit} onChange={change} />
                  <label htmlFor="address-postal">Postal Code</label><input id="address-postal" name="postalCode" value={form.postalCode} onChange={change} pattern="[0-9]{6}" maxLength={6} required />
                </div>
                <div className="address-form-buttons"><button type="button" className="account-outline-button" onClick={() => setShowForm(false)}>Cancel</button><button className="account-pink-button">Save Address</button></div>
              </form>}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
export default Addresses;
