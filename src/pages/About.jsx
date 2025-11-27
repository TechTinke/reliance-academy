import React from "react";
import Carousel from "react-bootstrap/Carousel";

function About() {
  return (
    <div>
      {/* Hero Section */}
      <div className="position-relative">
        <img
          src="/gallery/hero.jpg"
          alt="About Reliance Academy"
          className="w-100"
          style={{ height: "300px", objectFit: "cover", borderRadius: "8px" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center">
          <h1 className="display-4 fw-bold">About Reliance Academy</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container my-5">
        <div className="row">
          <div className="col-md-6">
            <p className="fw-bold">
              Come Experience The Reliance Ecosystem Where Nature Meets
              Education
            </p>
            <p>
              At Reliance Academy, we believe that fun, affordability, and
              holistic development can come together to create a truly unique
              learning experience. Our kindergarten is conveniently located in
              Kitengela, Kenya, offering a refreshing foundation rooted in play
              and intentional growth.
            </p>

            <img
              src="/gallery/about1.jpg"
              alt="Children learning and playing"
              className="img-fluid my-3 rounded shadow-sm"
              style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
            />

            <p className="fst-italic fw-medium">
              Founded by passionate educators, Reliance Academy was designed for
              children and families who value child-centered learning without
              sacrificing joy and creativity. Our programs are affordably priced
              and equipped with everything needed—from engaging classrooms to
              eco-friendly materials—to make your child's early years relaxed
              and fulfilling.
            </p>
          </div>

          <div className="col-md-6">
            <img
              src="/gallery/about2.jpg"
              alt="Happy students at Reliance Academy"
              className="img-fluid my-3 rounded shadow-sm"
              style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
            />

            <p className="fst-italic fw-medium">
              Our activities are built around growth and sustainability.
              Everything here is thoughtfully designed to enhance your child's
              experience while caring for their development.
            </p>

            <ul className="list-unstyled">
              <li className="mb-2">
                An interactive music program where young minds explore rhythms
                and sounds to nourish creativity.
              </li>
              <li className="mb-2">
                Swimming sessions for physical wellness and confidence-building
                in a safe environment.
              </li>
              <li className="mb-2">
                Art classes offering hands-on projects for self-expression and
                fine motor skills.
              </li>
              <li className="mb-2">
                Soccer games promoting teamwork, exercise, and fun outdoor play.
              </li>
              <li className="mb-2">
                Peaceful story times and group activities ideal for social
                skills and imagination.
              </li>
            </ul>

            <p>
              Whether you're starting your child's education journey or seeking
              a nurturing space, Reliance Academy offers a serene, affordable,
              and developmentally focused place to grow. Welcome to a lifestyle
              where learning meets joy.
            </p>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="my-5">
          <h2 className="text-center fw-bold mb-4">
            What Are Parents and Kids Saying?
          </h2>
          <Carousel data-bs-ride="carousel" interval={4000}>
            <Carousel.Item>
              <div className="text-center p-5 bg-light rounded">
                <p className="lead">
                  "Reliance Academy has been a game-changer. Amazing teachers!"
                </p>
                <p className="text-warning">★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-5 bg-light rounded">
                <p className="lead">
                  "Nurturing environment. Our daughter loves it!"
                </p>
                <p className="text-warning">★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-5 bg-light rounded">
                <p className="lead">"Fantastic programs! Highly recommend."</p>
                <p className="text-warning">★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-5 bg-light rounded">
                <p className="lead">
                  "Affordable and engaging. Son thrives here."
                </p>
                <p className="text-warning">★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-5 bg-light rounded">
                <p className="lead">
                  "Wonderful community. Keeps us connected."
                </p>
                <p className="text-warning">★★★★★</p>
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export default About;
