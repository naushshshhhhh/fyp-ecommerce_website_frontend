import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Login.css';
import './Auth.css';

function NewPassword() {
  const navigate = useNavigate();
  function reset(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.password.value !== form.confirmPassword.value) {
      alert('Passwords do not match.');
      return;
    }
    alert('Demo complete. Your demo account password has not changed.');
    navigate('/login');
  }
  return (
    <div className="login-page">
      <Navbar hideLogin />
      <div className="login-background" style={{ backgroundImage: 'url("/images/login-bg.png")' }}>
        <div className="login-card reset-card">
          <h1>New Password</h1>
          <form onSubmit={reset}>
            <input name="password" type="password" placeholder="New Password" aria-label="New password" minLength={8} required />
            <input name="confirmPassword" type="password" placeholder="Confirm Password" aria-label="Confirm password" required />
            <button className="login-submit">Reset Password</button>
          </form>
          <Link to="/login" className="login-link">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}
export default NewPassword;
