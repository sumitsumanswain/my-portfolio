import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">
            <span aria-hidden="true">&lt;/&gt;</span> Sumitdev
          </h2>
          <p className="footer-role">Frontend developer &amp; AI prompt engineer</p>
          <p className="footer-description">
            I build clean, responsive websites and user-friendly web experiences.
          </p>
        </div>

        <div className="footer-contact">
          <h2>Stay in touch</h2>
          <a href="mailto:sumitswain1010@gmail.com" className="footer-contact-item">
            <FaEnvelope aria-hidden="true" />
            <span>sumitswain1010@gmail.com</span>
          </a>
          <p className="footer-contact-item">
            <FaMapMarkerAlt aria-hidden="true" />
            <span>India</span>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Sumitdev. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
