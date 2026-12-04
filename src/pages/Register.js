import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { apiRequest, saveSession } from '../services/api';
import './Login.css';
import './Auth.css';

function Register() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  async function register(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const email = form.get('email').trim().toLowerCase();
    const password = form.get('password');

    if (password !== form.get('confirmPassword')) {
      alert('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: { name, email, password },
      });
      saveSession(data); // logs the new customer in straight away
      navigate('/account');
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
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
            <button className="login-submit" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Register'}
            </button>
          </form>
          <p className="auth-bottom-text">Already have an account? <Link to="/login">Log In</Link></p>
        </div>
      </div>
    </div>
  );
}
export default Register;