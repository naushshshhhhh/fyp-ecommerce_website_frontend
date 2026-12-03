import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AccountSidebar from '../components/AccountSidebar';
import { getDemoUsers } from '../services/demoUsers';
import './Account.css';

function MyAccount() {
  const email = sessionStorage.getItem('email') || '';
  const user = getDemoUsers().find(item => item.email === email);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({ name: user ? user.name : '', dob: '', gender: '', phone: '', email: email });

  function change(event) {
    setProfile({ ...profile, [event.target.name]: event.target.value });
  }
  function save(event) {
    event.preventDefault();
    setEditing(false);
    alert('Profile updated for this page only.');
  }
  return (
    <div className="account-page">
      <Navbar hideLogin />
      <main className="account-container">
        <h1>Account Settings</h1><p>Manage your personal information and account.</p>
        <div className="account-layout">
          <AccountSidebar />
          <div className="account-content">
            <form onSubmit={save}>
              <section className="account-card">
                <div className="account-card-heading"><h2>Basic Information</h2>{!editing && <button type="button" className="account-outline-button" onClick={() => setEditing(true)}>Edit</button>}</div>
                <div className="account-form">
                  <label htmlFor="full-name">Full Name</label><input id="full-name" name="name" value={profile.name} disabled={!editing} onChange={change} required />
                  <label htmlFor="dob">Date of Birth</label><input id="dob" type="date" name="dob" value={profile.dob} disabled={!editing} onChange={change} />
                  <label htmlFor="gender">Gender</label><select id="gender" name="gender" value={profile.gender} disabled={!editing} onChange={change}><option value="">Select Gender</option><option>Male</option><option>Female</option><option>Prefer not to say</option></select>
                  <label htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" value={profile.phone} disabled={!editing} onChange={change} />
                </div>
              </section>
              <section className="account-card">
                <div className="account-card-heading"><h2>Account Information</h2></div>
                <div className="account-form">
                  <label htmlFor="account-email">Email</label><input id="account-email" type="email" name="email" value={profile.email} disabled={!editing} onChange={change} required />
                  <label>Password</label><div className="account-password"><span>••••••••</span><Link to="/reset-password">Change Password</Link></div>
                </div>
              </section>
              {editing && <button className="account-pink-button">Save Changes</button>}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
export default MyAccount;
