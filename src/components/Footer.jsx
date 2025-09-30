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
            <img
              src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/434028858_979095870645865_3672526506012853280_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=nEfcjk9fga4Q7kNvwEd357m&_nc_oc=AdmYaldNmpkw__9ED_F12-kh1O6qeoltDu7wzGY0LSvFpHlCujE3u3D1rObgGVWfM8c&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=K3278YEmJZ8W37JouF-ZGQ&oh=00_AfbZrm4pu32Kd9juAOQ9QgD_24rTAw2wgWhIJYvrEZzxdw&oe=68E18FC0"
              alt="Logo"
              width="200"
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
                <a href="/about" className="text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="/clubs-activities" className="text-white">
                  Clubs and Activities
                </a>
              </li>
              <li>
                <a href="/gallery" className="text-white">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white">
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
          &copy; {new Date().getFullYear()} Reliance Academy. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
