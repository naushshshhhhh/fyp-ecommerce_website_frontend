import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Login.css';
import './Auth.css';

function Register() {
  const navigate = useNavigate();
  function register(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.password.value !== form.confirmPassword.value) {
      alert('Passwords do not match.');
      return;
    }
    alert('Registration is a demo. Use the existing customer account to log in.');
    navigate('/login');
  }
  return (
    <div className="login-page">
      <Navbar hideLogin />
      <div className="login-background" style={{ backgroundImage: 'url("/images/login-bg.png")' }}>
        <div className="login-card register-card">
          <h1>Create Account</h1>
          <form onSubmit={register}>
            <input name="name" placeholder="Full Name" aria-label="Full name" required />
            <input name="email" type="email" placeholder="Email" aria-label="Email" required />
            <input name="password" type="password" placeholder="Password" aria-label="Password" minLength={8} required />
            <input name="confirmPassword" type="password" placeholder="Confirm Password" aria-label="Confirm password" required />
            <label className="register-terms"><input type="checkbox" required /> I agree to the terms and conditions.</label>
            <button className="login-submit">Register</button>
          </form>
          <p className="auth-bottom-text">Already have an account? <Link to="/login">Log In</Link></p>
        </div>
      </div>
    </div>
  );
}
export default Register;
