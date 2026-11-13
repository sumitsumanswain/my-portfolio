
import "./Scrolldownbutton.css";

export default function ScrollDownButton({ onClick, isLocked }) {
  return (
    <button
      type="button"
      className={`scroll-down ${isLocked ? "is-locked" : ""}`}
      aria-label="Scroll down to services section"
      aria-disabled={isLocked}
      disabled={isLocked}
      onClick={onClick}
    >
      <span className="scroll-down__line"></span>

      <span className="scroll-down__circle">
        <svg
          viewBox="0 0 24 24"
          width="38"
          height="38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 3V20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <path
            d="M5 13L12 20L19 13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}
