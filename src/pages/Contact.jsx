import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="container my-5 text-center">
      <h1 className="fw-bold">Contact Us</h1>
      <div className="row justify-content-center">
        <div className="col-md-4 mb-4">
          <FaMapMarkerAlt size={48} className="mb-2" color="#A7C7E7" />
          <p>Kitengela, Kenya</p>
        </div>
        <div className="col-md-4 mb-4">
          <FaPhone size={48} className="mb-2" color="#B2D8B2" />
          <p>+254717773110</p>
        </div>
        <div className="col-md-4 mb-4">
          <FaEnvelope size={48} className="mb-2" color="#FF0000" />
          <p>reliance.kitengela@gmail.com</p>
        </div>
      </div>
      <div className="my-4">
        <h3 className="italic">Follow Us</h3>
        <a href="https://instagram.com" className="mx-2">
          <FaInstagram size={32} color="#FFFFFF" />
        </a>
        <a href="https://facebook.com" className="mx-2">
          <FaFacebook size={32} color="#FFFFFF" />
        </a>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.599284172775!2d36.95895181475778!3d-1.4765189989999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f6e5b5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sKitengela!5e0!3m2!1sen!2ske!4v1727600000000!5m2!1sen!2ske"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>{" "}
      {/* Kitengela map */}
    </div>
  );
}

export default Contact;
