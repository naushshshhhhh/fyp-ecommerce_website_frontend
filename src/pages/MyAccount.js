import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AccountSidebar from "../components/AccountSidebar";
import "./Account.css";

function MyAccount() {

  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Username",
    dob: "",
    gender: "",
    email: "username@example.com",
    phone: ""
  });

  function handleChange(event) {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value
    });
  }

  function saveProfile(event) {
    event.preventDefault();
    setEditing(false);
    alert("Profile updated for this demo.");
  }

  return (
    <div className="account-page">

      <Navbar hideLogin={true} />

      <main className="account-container">

        <h1>Account Settings</h1>
        <p>Manage your personal information and account.</p>

        <div className="account-layout">

          <AccountSidebar />

          <div className="account-content">

            <form onSubmit={saveProfile}>

              {/* Basic Information */}

              <section className="account-card">

                <div className="account-card-heading">

                  <h2>Basic Information</h2>

                  {!editing && (
                    <button
                      type="button"
                      className="account-outline-button"
                      onClick={() => setEditing(true)}
                    >
                      Edit
                    </button>
                  )}

                </div>

                <div className="account-form">

                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    disabled={!editing}
                    required
                  />

                  <label>Date of Birth</label>

                  <input
                    type="date"
                    name="dob"
                    value={profile.dob}
                    onChange={handleChange}
                    disabled={!editing}
                  />

                  <label>Gender</label>

                  <select
                    name="gender"
                    value={profile.gender}
                    onChange={handleChange}
                    disabled={!editing}
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Prefer not to say</option>
                  </select>

                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={profile.phone}
                    onChange={handleChange}
                    disabled={!editing}
                  />

                </div>

              </section>

              {/* Account Information */}

              <section className="account-card">

                <div className="account-card-heading">
                  <h2>Account Information</h2>
                </div>

                <div className="account-form">

                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!editing}
                    required
                  />

                  <label>Password</label>

                  <div className="account-password">

                    <span>••••••••</span>

                    <Link to="/reset-password">
                      Change Password
                    </Link>

                  </div>

                </div>

              </section>

              {editing && (
                <button
                  type="submit"
                  className="account-pink-button"
                >
                  Save Changes
                </button>
              )}

            </form>

          </div>

        </div>

      </main>

    </div>
  );
}

export default MyAccount;