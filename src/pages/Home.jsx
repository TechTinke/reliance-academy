import React from "react";
import Carousel from "react-bootstrap/Carousel";

function Home() {
  return (
    <div>
      {/* Hero Slider — exactly 600px, same as original */}
      <Carousel data-bs-ride="carousel" interval={3000}>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/gallery/hero1.jpg"
            alt="Hero 1"
            style={{ height: "600px", objectFit: "cover", borderRadius: "8px" }}
          />
          <Carousel.Caption style={{ background: "none", padding: 0 }}>
            <h1
              className="display-3 fw-bold"
              style={{ fontFamily: "Roboto", color: "#F3F4F6" }}
            >
              Welcome to Reliance Academy
            </h1>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/gallery/hero2.jpg"
            alt="Hero 2"
            style={{ height: "600px", objectFit: "cover", borderRadius: "8px" }}
          />
          <Carousel.Caption style={{ background: "none", padding: 0 }}>
            <h1
              className="display-4"
              style={{ fontFamily: "Montserrat", color: "#4B5EAA" }}
            >
              Explore the Serene Reliance Ecosystem
            </h1>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/gallery/hero3.jpg"
            alt="Hero 3"
            style={{ height: "600px", objectFit: "cover", borderRadius: "8px" }}
          />
          <Carousel.Caption style={{ background: "none", padding: 0 }}>
            <h1
              className="display-3 fw-bold"
              style={{ fontFamily: "Roboto", color: "#F3F4F6" }}
            >
              Participate in Fun, Child-Engaging Activities
            </h1>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Mission Section — building image exactly like original */}
      <div className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img src="/gallery/logo.jpeg" alt="Logo" width="200" />
            <h2 className="fw-bold">Welcome to Reliance Academy</h2>
            <h3>Labor Omnia Vincit</h3>
            <p className="bold-italic">
              Our mission is to provide a nurturing environment where young
              minds flourish through play-based learning, fostering creativity,
              curiosity, and a love for education in Kitengela.
            </p>
          </div>
          <div className="col-md-6">
            <img
              src="/gallery/building.webp"
              alt="School"
              className="img-fluid rounded"
              style={{ maxHeight: "300px", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>

      {/* Sneak Peek Carousel — exactly like your original (same size & centering) */}
      <div className="container my-5">
        <h2 className="text-center fw-bold">
          A Sneak Peek Into Our Clubs and Activities
        </h2>
        <p className="text-center">
          Engage your child in exciting clubs like music, swimming, art, and
          soccer. These activities build skills, confidence, and lifelong
          friendships in a fun, supportive setting.
        </p>

        <Carousel
          variant="dark"
          wrap={true}
          className="sneak-peek-carousel"
          data-bs-ride="carousel"
          interval={3000}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <Carousel.Item key={i}>
              <div className="text-center">
                {/* This wrapper + mx-auto forces perfect centering & same size as original */}
                <img
                  src={`/gallery/clubs/club${i + 1}.jpg`}
                  alt={`Activity ${i + 1}`}
                  className="img-fluid d-block mx-auto"
                  style={{ maxHeight: "500px", objectFit: "contain" }}
                />
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* Overview — unchanged */}
      <div className="container my-5 bg-secondary p-4 rounded">
        <h2 className="text-center fw-bold">Discover Reliance Academy</h2>
        <p className="text-center">
          For parents seeking a nurturing, engaging space that prioritizes early
          learning and fun, Reliance Academy offers a cozy, child-centered
          experience. Our kindergarten fosters creativity, social skills, and
          foundational knowledge in a safe, vibrant environment.
        </p>
      </div>
    </div>
  );
}

export default Home;
