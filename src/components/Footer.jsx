import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="py-4"
      style={{
        background: "linear-gradient(135deg, #1F2937, #4B5EAA)",
        color: "#F3F4F6",
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            {/* Local logo from public folder */}
            <img
              src="/gallery/logo.jpeg"
              alt="Reliance Academy Logo"
              width="200"
              className="mb-3"
            />
            <h5 className="fw-bold">Reliance Academy</h5>
            <p>Labor Omnia Vincit</p>
            <p>
              Nurturing young minds in Kitengela with play-based learning,
              fostering creativity, confidence, and a love for education in a
              vibrant environment.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/about" className="text-white text-decoration-none">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/clubs-activities"
                  className="text-white text-decoration-none"
                >
                  Clubs and Activities
                </a>
              </li>
              <li>
                <a href="/gallery" className="text-white text-decoration-none">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold">Contact</h5>
            <p>
              <FaMapMarkerAlt className="me-2" /> Kitengela, Kenya
            </p>
            <p>
              <FaPhone className="me-2" /> +254717773110
            </p>
            <p>
              <FaEnvelope className="me-2" /> reliance.kitengela@gmail.com
            </p>
          </div>
        </div>

        <div className="text-center mt-3">
          © {new Date().getFullYear()} Reliance Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
