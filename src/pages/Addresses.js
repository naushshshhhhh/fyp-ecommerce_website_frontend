import React, { useState } from "react";
import Navbar from "../components/Navbar";
import AccountSidebar from "../components/AccountSidebar";
import "./Account.css";

function Addresses() {

  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyAddress = {
    label: "",
    name: "",
    phone: "",
    address: "",
    unit: "",
    postalCode: ""
  };

  const [form, setForm] = useState(emptyAddress);


  // Update Form

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }


  // Open Add Address Form

  function addAddress() {
    setForm(emptyAddress);
    setEditId(null);
    setShowForm(true);
  }


  // Save Address

  function saveAddress(event) {
    event.preventDefault();

    if (editId !== null) {

      setAddresses(addresses.map((item) =>
        item.id === editId
          ? { ...item, ...form }
          : item
      ));

    } else {

      setAddresses([
        ...addresses,
        {
          ...form,
          id: Date.now(),
          isDefault: addresses.length === 0
        }
      ]);

    }

    setShowForm(false);
    setEditId(null);
    setForm(emptyAddress);
  }


  // Edit Address

  function editAddress(item) {
    setForm({
      label: item.label,
      name: item.name,
      phone: item.phone,
      address: item.address,
      unit: item.unit,
      postalCode: item.postalCode
    });

    setEditId(item.id);
    setShowForm(true);
  }


  // Delete Address

  function deleteAddress(id) {

    if (window.confirm("Delete this address?")) {

      const remaining = addresses.filter(
        (item) => item.id !== id
      );

      if (
        remaining.length > 0 &&
        !remaining.some((item) => item.isDefault)
      ) {
        remaining[0] = {
          ...remaining[0],
          isDefault: true
        };
      }

      setAddresses(remaining);
      setShowForm(false);
      setEditId(null);
    }
  }


  // Set Default Address

  function setDefault(id) {

    setAddresses(addresses.map((item) => ({
      ...item,
      isDefault: item.id === id
    })));

  }


  return (
    <div className="account-page">

      <Navbar hideLogin={true} />

      <main className="account-container">

        <h1>Addresses</h1>
        <p>Manage your saved delivery addresses.</p>

        <div className="account-layout">

          <AccountSidebar />

          <div className="account-content">

            <section className="account-card">

              <div className="account-card-heading">

                <h2>My Addresses</h2>

                <button
                  className="account-pink-button"
                  onClick={addAddress}
                >
                  + Add New Address
                </button>

              </div>


              {/* Empty Addresses */}

              {addresses.length === 0 && !showForm && (

                <div className="account-empty">

                  <h3>No saved addresses</h3>

                  <p>Add a delivery address to get started.</p>

                </div>

              )}


              {/* Address List */}

              {addresses.map((item) => (

                <div
                  className="saved-address"
                  key={item.id}
                >

                  <div>

                    <h3>
                      {item.label}
                      {item.isDefault && (
                        <span className="default-address">
                          Default
                        </span>
                      )}
                    </h3>

                    <p>{item.name}</p>
                    <p>{item.address} {item.unit}</p>
                    <p>Singapore {item.postalCode}</p>
                    <p>{item.phone}</p>

                  </div>

                  <div className="address-actions">

                    <button
                      className="account-outline-button"
                      onClick={() => editAddress(item)}
                    >
                      Edit
                    </button>

                    <button
                      className="account-pink-button"
                      onClick={() => deleteAddress(item.id)}
                    >
                      Delete
                    </button>

                    {!item.isDefault && (
                      <button
                        className="account-outline-button"
                        onClick={() => setDefault(item.id)}
                      >
                        Set Default
                      </button>
                    )}

                  </div>

                </div>

              ))}


              {/* Add or Edit Address Form */}

              {showForm && (

                <form
                  className="address-form"
                  onSubmit={saveAddress}
                >

                  <h2>
                    {editId !== null
                      ? "Edit Address"
                      : "Add New Address"}
                  </h2>

                  <div className="account-form">

                    <label>Address Label</label>

                    <input
                      name="label"
                      placeholder="Home or Office"
                      value={form.label}
                      onChange={handleChange}
                      required
                    />

                    <label>Full Name</label>

                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />

                    <label>Phone Number</label>

                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />

                    <label>Street Address</label>

                    <input
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />

                    <label>Unit Number</label>

                    <input
                      name="unit"
                      placeholder="#01-01"
                      value={form.unit}
                      onChange={handleChange}
                    />

                    <label>Postal Code</label>

                    <input
                      name="postalCode"
                      value={form.postalCode}
                      onChange={handleChange}
                      maxLength={6}
                      pattern="[0-9]{6}"
                      inputMode="numeric"
                      required
                    />

                  </div>

                  <div className="address-form-buttons">

                    <button
                      type="button"
                      className="account-outline-button"
                      onClick={() => setShowForm(false)}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="account-pink-button"
                    >
                      Save Address
                    </button>

                  </div>

                </form>

              )}

            </section>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Addresses;