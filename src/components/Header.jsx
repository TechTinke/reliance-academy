import { FaPhone, FaEnvelope, FaInstagram, FaFacebook } from "react-icons/fa";

function Header() {
  return (
    <header className="bg-dark py-2">
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo + Title */}
        <div className="d-flex align-items-center">
          <img
            src="/gallery/logo.jpeg" // Local logo
            alt="Reliance Academy Logo"
            width="150"
            height="100"
            style={{ objectFit: "contain" }}
          />
          <h1
            className="ms-3 mb-0"
            style={{ color: "#6B728E", fontSize: "1.5rem" }}
          >
            Reliance Academy
          </h1>
        </div>

        {/* Contact & Social Icons */}
        <div
          className="d-flex align-items-center flex-wrap"
          style={{ fontSize: "0.9rem" }}
        >
          <a
            href="https://instagram.com"
            className="me-3 text-white"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href="https://facebook.com"
            className="me-3 text-white"
            target="_blank"
            rel="noreferrer"
          >
            <FaFacebook size={18} />
          </a>
          <span className="me-3 text-white">
            <FaPhone className="me-1" /> +254717773110
          </span>
          <span className="text-white">
            <FaEnvelope className="me-1" /> reliance.kitengela@gmail.com
          </span>
        </div>
      </div>
      <hr className="my-0 border-top border-light" />
    </header>
  );
}

export default Header;
