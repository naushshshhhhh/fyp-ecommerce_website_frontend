import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Login.css";
import "./Auth.css";

function Register() {

  const navigate = useNavigate();

  function handleRegister(event) {
    event.preventDefault();

    const password = event.target.password.value;
    const confirmPassword = event.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Registration demo completed.");
    navigate("/login");
  }

  function socialRegister() {
    alert("Social registration is not connected yet.");
  }

  return (
    <div className="login-page">

      <Navbar hideLogin={true} />

      <div
        className="login-background"
        style={{
          backgroundImage: 'url("/images/login-bg.png")'
        }}
      >

        <div className="login-card register-card">

          <h1>Register</h1>

          <form onSubmit={handleRegister}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
            />

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              minLength={8}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              minLength={8}
              required
            />

            <label className="register-terms">
              <input type="checkbox" required />
              I agree to the Terms and Conditions.
            </label>

            <button type="submit" className="login-submit">
              Register
            </button>

          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          <button
            className="social-login"
            onClick={socialRegister}
          >
            <img src="/images/microsoft.png" alt="" />
            Sign up with Microsoft
          </button>

          <button
            className="social-login"
            onClick={socialRegister}
          >
            <img src="/images/apple.png" alt="" />
            Sign up with Apple
          </button>

          <button
            className="social-login"
            onClick={socialRegister}
          >
            <img src="/images/google.png" alt="" />
            Sign up with Google
          </button>

          <p className="auth-bottom-text">
            Already have an account?{" "}
            <Link to="/login">Log In</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;