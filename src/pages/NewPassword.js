import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Login.css";
import "./Auth.css";

function NewPassword() {

  const navigate = useNavigate();

  function resetPassword(event) {
    event.preventDefault();

    const password = event.target.password.value;
    const confirmPassword = event.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Password reset demo completed.");

    navigate("/login");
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

        <div className="login-card reset-card">

          <h1>Reset Password</h1>

          <form onSubmit={resetPassword}>

            <input
              type="password"
              name="password"
              placeholder="New Password"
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

            <button type="submit" className="login-submit">
              Reset Password
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default NewPassword;