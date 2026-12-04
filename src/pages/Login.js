import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { apiRequest, saveSession } from '../services/api';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  async function handleLogin(event) {
    event.preventDefault();
    const email = event.target.email.value.trim().toLowerCase();
    const password = event.target.password.value;

    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      saveSession(data);
      navigate(location.state?.from === '/cart' ? '/cart' : '/account');
    } catch (err) {
      alert(err.message);
    }
  }

  function socialLogin() {
    alert('Social login is not connected yet.');
  }

  return <div className="login-page">
    <Navbar hideLogin={true} />
    <div className="login-background" style={{ backgroundImage: 'url("/images/login-bg.png")' }}>
      <div className="login-card">
        <h1>Log In</h1>
        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Email" aria-label="Email" required />
          <input type="password" name="password" placeholder="Password" aria-label="Password" required />
          <button type="submit" className="login-submit">Login</button>
        </form>
        <div className="login-divider">
          <span>or</span>
        </div>
        {['Microsoft', 'Apple', 'Google'].map(brand => <button key={brand} className="social-login" onClick={socialLogin}><img src={`/images/${brand.toLowerCase()}.png`} alt="" />Sign in with {brand}</button>)}
        <div className="login-divider">
          <span>or</span>
        </div>
        <Link to="/register" className="login-link">Create an account</Link>
        <Link to="/reset-password" className="login-link">Forgot Password</Link>
      </div>
    </div>
  </div>;
}
export default Login;