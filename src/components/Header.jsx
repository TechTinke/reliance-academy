import { FaPhone, FaEnvelope, FaInstagram, FaFacebook } from "react-icons/fa";

function Header() {
  return (
    <header className="bg-dark py-2">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <img
            src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/434028858_979095870645865_3672526506012853280_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=nEfcjk9fga4Q7kNvwEd357m&_nc_oc=AdmYaldNmpkw__9ED_F12-kh1O6qeoltDu7wzGY0LSvFpHlCujE3u3D1rObgGVWfM8c&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=K3278YEmJZ8W37JouF-ZGQ&oh=00_AfbZrm4pu32Kd9juAOQ9QgD_24rTAw2wgWhIJYvrEZzxdw&oe=68E18FC0"
            alt="Reliance Academy Logo"
            width="150"
            height="100"
          />
          <h1
            className="ms-3 mb-0"
            style={{ color: "#6B728E", fontSize: "1.5rem" }}
          >
            Reliance Academy
          </h1>
        </div>
        <div
          className="d-flex align-items-center flex-wrap"
          style={{ fontSize: "0.9rem" }}
        >
          <a href="https://instagram.com" className="me-3 text-white">
            <FaInstagram size={18} />
          </a>
          <a href="https://facebook.com" className="me-3 text-white">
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
