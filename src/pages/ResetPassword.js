import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Login.css';
import './Auth.css';

function ResetPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);

  function sendOtp() {
    if (!email.includes('@')) {
      alert('Enter your email first.');
      return;
    }
    setSent(true);
    alert('Demo OTP: 123456. No email was sent.');
  }
  function verify(event) {
    event.preventDefault();
    if (sent && otp === '123456') {
      navigate('/new-password');
    } else {
      alert('Incorrect OTP.');
    }
  }
  return (
    <div className="login-page">
      <Navbar hideLogin />
      <div className="login-background" style={{ backgroundImage: 'url("/images/login-bg.png")' }}>
        <div className="login-card reset-card">
          <h1>Reset Password</h1><p>Enter your email and OTP.</p>
          <form onSubmit={verify}>
            <input type="email" placeholder="Email" aria-label="Email" value={email} onChange={event => setEmail(event.target.value)} required />
            <button type="button" className="send-otp" onClick={sendOtp}>Send OTP</button>
            <input className="otp-input" placeholder="Enter OTP" aria-label="OTP" value={otp} onChange={event => setOtp(event.target.value)} maxLength={6} required />
            <button className="login-submit">Verify</button>
          </form>
          <Link to="/login" className="login-link">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}
export default ResetPassword;
