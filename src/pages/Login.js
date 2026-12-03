import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Login.css";

function Login() {

  function handleLogin(event) {
    event.preventDefault();
    alert("Login is not connected to the backend yet.");
  }

  function socialLogin() {
    alert("Social login is not connected yet.");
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

        <div className="login-card">

          <h1>Log In</h1>

          {/* Email and Password */}

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Email"
              aria-label="Email"
              required
            />

            <input
              type="password"
              placeholder="Password"
              aria-label="Password"
              required
            />

            <button type="submit" className="login-submit">
              Login
            </button>

          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          {/* Microsoft Login */}

          <button className="social-login" onClick={socialLogin}>
            <img src="/images/microsoft.png" alt="" />
            Sign in with Microsoft
          </button>

          {/* Apple Login */}

          <button className="social-login" onClick={socialLogin}>
            <img src="/images/apple.png" alt="" />
            Sign in with Apple
          </button>

          {/* Google Login */}

          <button className="social-login" onClick={socialLogin}>
            <img src="/images/google.png" alt="" />
            Sign in with Google
          </button>

          <div className="login-divider">
            <span>or</span>
          </div>

          {/* Create Account */}

          <Link to="/register" className="login-link">
            Create an account
          </Link>

          {/* Forgot Password */}

          <Link to="/reset-password" className="login-link">
            Forgot Password
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;