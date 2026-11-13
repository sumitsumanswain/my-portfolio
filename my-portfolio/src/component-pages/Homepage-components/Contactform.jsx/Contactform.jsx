
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contactform.css";

function ContactForm() {
  const formRef = useRef(null);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSending) return;

    const form = formRef.current;

    if (!form || !form.checkValidity()) {
      form?.reportValidity();
      return;
    }

    // Get EmailJS configuration from .env
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check configuration
    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: "Email service configuration is missing. Please try again later.",
      });
      return;
    }

    // Prevent empty or whitespace-only messages
    const formData = new FormData(form);
    const name = formData.get("from_name")?.trim();
    const email = formData.get("from_email")?.trim();
    const message = formData.get("message")?.trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please fill in all fields correctly.",
      });
      return;
    }

    setIsSending(true);
    setStatus({
      type: "sending",
      message: "Sending your message...",
    });

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        form,
        { publicKey }
      );

      form.reset();

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message: "Sorry! Unable to send your message. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Left Side Illustration */}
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

                <div className="screen-message">
                  Let's talk!
                </div>
              </div>
            </div>

            <div className="laptop-base">
              <span />
            </div>
          </div>

          <p className="contact-visual-caption">
            GET IN TOUCH
          </p>
        </div>

        {/* Right Side Contact Form */}
        <div className="contact-form-panel">
          <p className="contact-eyebrow">
            LET'S CONNECT
          </p>

          <h1>
            Contact <span className="contact-highlight">Me</span>
          </h1>

          <p className="contact-intro">
            Have a project in mind? Send me a message and let's create
            something great together.
          </p>

          <form
            ref={formRef}
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <label htmlFor="contact-name">
              Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="from_name"
              placeholder="Enter your name"
              minLength={2}
              maxLength={100}
              autoComplete="name"
              required
            />

            <label htmlFor="contact-email">
              Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="from_email"
              placeholder="Enter your email address"
              maxLength={254}
              autoComplete="email"
              required
            />

            <label htmlFor="contact-message">
              Send me a message
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              minLength={5}
              maxLength={5000}
              placeholder="Write your message here..."
              required
            />

            <button
              type="submit"
              disabled={isSending}
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {status.message && (
              <p
                className={`contact-status contact-${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
