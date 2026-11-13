import { useState } from "react";
import "./Contactform.css";

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-visual" aria-hidden="true">
          <div className="contact-orbit orbit-one" />
          <div className="contact-orbit orbit-two" />
          <span className="contact-float float-heart">♥</span>
          <span className="contact-float float-mail">✉</span>
          <span className="contact-float float-chat">•••</span>
          <span className="contact-float float-star">✦</span>

          <div className="contact-laptop">
            <div className="laptop-screen">
              <div className="screen-topbar">
                <span />
                <span />
                <span />
              </div>
              <div className="screen-content">
                <span className="screen-line line-short" />
                <span className="screen-line" />
                <span className="screen-line line-medium" />
                <div className="screen-message">Let&apos;s talk!</div>
              </div>
            </div>
            <div className="laptop-base">
              <span />
            </div>
          </div>

          <p className="contact-visual-caption">GET IN TOUCH</p>
        </div>

        <div className="contact-form-panel">
          <p className="contact-eyebrow">LET&apos;S CONNECT</p>
          <h1>Contact <span className="contact-highlight">Me</span></h1>
          <p className="contact-intro">
            Have a project in mind? Send me a message and let&apos;s create
            something great together.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" required />

            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" required />

            <label htmlFor="contact-message">Send me a message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              required
            />

            <button type="submit">Submit</button>
            {submitted && (
              <p className="contact-success" role="status">
                Thanks! Your message is ready to send.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
