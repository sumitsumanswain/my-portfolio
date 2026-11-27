
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import "./Herorightsection.css";

const socialLinks = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: "https://github.com/sumitsumanswain",
    color: "#24292f",
    glow: "rgba(255, 255, 255, 0.55)",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: "https://linkedin.com/in/sumit-swain-9a3164368",
    color: "#0a66c2",
    glow: "rgba(10, 102, 194, 0.75)",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    url: "https://www.instagram.com/jaganssumit/",
    color: "#e1306c",
    glow: "rgba(225, 48, 108, 0.75)",
  },
  {
    name: "Twitter",
    icon: <FaXTwitter />,
    url: "https://x.com/sumitsumandev",
    color: "#1da1f2",
    glow: "rgba(29, 161, 242, 0.75)",
  },
];

export default function HeroRightSection() {
  // Duplicate items for seamless infinite scrolling
  const scrollingLinks = [...socialLinks, ...socialLinks];

  return (
    <aside className="social-rail" aria-label="Social media links">
      <div className="social-rail-viewport">
        <div className="social-rail-track">
          {scrollingLinks.map((social, index) => (
            <a
              key={`${social.name}-${index}`}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`rail-icon rail-${social.name.toLowerCase()}`}
              style={{
                "--brand-color": social.color,
                "--brand-glow": social.glow,
              }}
              aria-label={social.name}
            >
              <span className="rail-icon-image">
                {social.icon}
              </span>

              <span className="rail-tooltip">
                {social.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
