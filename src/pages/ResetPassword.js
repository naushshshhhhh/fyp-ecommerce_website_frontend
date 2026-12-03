import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Login.css";
import "./Auth.css";

function ResetPassword() {

  const navigate = useNavigate();

  const [otpSent, setOtpSent] = useState(false);

  function sendOTP(event) {

    const emailInput = event.currentTarget.form.elements.email;

    if (!emailInput.reportValidity()) {
      return;
    }

    setOtpSent(true);

    alert("Your demo OTP is 123456");
  }

  function verifyOTP(event) {
    event.preventDefault();

    const otp = event.target.otp.value;

    if (!otpSent) {
      alert("Please request an OTP first.");
      return;
    }

    if (otp === "123456") {
      navigate("/new-password");
    } else {
      alert("Incorrect OTP. Please try again.");
    }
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

          <form onSubmit={verifyOTP}>

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={() => setOtpSent(false)}
              required
            />

            <div className="otp-input">

              <input
                type="text"
                name="otp"
                placeholder="OTP"
                maxLength={6}
                inputMode="numeric"
                pattern="[0-9]{6}"
                required
              />

              <button
                type="button"
                className="send-otp"
                onClick={sendOTP}
              >
                {otpSent ? "Resend" : "Send OTP"}
              </button>

            </div>

            <button type="submit" className="login-submit">
              Verify OTP
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default ResetPassword;