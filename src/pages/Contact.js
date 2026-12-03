import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.css";

function Contact() {

  function handleSubmit(event) {
    event.preventDefault();
    alert("Demo only. Your message has not been sent.");
  }

  return (
    <div className="contact-page">

      <Navbar />

      <main className="contact-container">

        <h1>
          Get in <span>Touch</span>
        </h1>

        <p>
          We'd love to hear from you.
        </p>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label>Name</label>
          <input
            type="text"
            placeholder="Your name"
            aria-label="Name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Your email"
            aria-label="Email"
            required
          />

          <label>Subject</label>
          <input
            type="text"
            placeholder="Subject"
            aria-label="Subject"
            required
          />

          <label>Message</label>
          <textarea
            placeholder="Write your message..."
            aria-label="Message"
            rows="5"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

        <div className="contact-information">

          <div>
            <strong>Email</strong>
            <p>hello@littlehd.com</p>
          </div>

          <div>
            <strong>Location</strong>
            <p>Singapore</p>
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Contact;