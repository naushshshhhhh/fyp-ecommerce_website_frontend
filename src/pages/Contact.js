import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.css";

function Contact() {

  function handleSubmit(event) {
    event.preventDefault();
    alert("Demo only. Your message has not been sent.");
    event.target.reset();
  }

  return (
    <div className="contact-page">

      <Navbar />

      <main className="contact-container">

        <div className="contact-content">

          <h1>
            Get in <span>Touch</span>
          </h1>

          <p className="contact-subtitle">
            Contact us with any questions you got.
          </p>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              placeholder="Name *"
              required
            />

            <input
              type="email"
              placeholder="Email *"
              required
            />

            <input
              type="tel"
              placeholder="Phone number *"
              required
            />

            <textarea
              placeholder="Comments"
              rows="6"
              required
            />

            <button type="submit">
              SEND
            </button>

          </form>

          <div className="contact-information">

            <div className="contact-info-item">

              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2
                A19.8 19.8 0 0 1 3.1 5.2
                2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7
                l.5 3a2 2 0 0 1-.6 1.8L8.6 10.8
                a16 16 0 0 0 4.6 4.6l1.3-1.3
                a2 2 0 0 1 1.8-.6l3 .5
                a2 2 0 0 1 2.7 2.9z" />
              </svg>

              <div>
                <h3>PHONE</h3>
                <p>+65 XXXX XXXX</p>
              </div>

            </div>

            <div className="contact-info-item">

              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <rect
                  x="2"
                  y="4"
                  width="20"
                  height="16"
                  rx="2"
                />

                <path d="M2 6l10 7L22 6" />
              </svg>

              <div>
                <h3>EMAIL</h3>
                <p className="contact-email">
                  contact@littlehd.com
                </p>
              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Contact;