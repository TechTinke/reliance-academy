import Carousel from "react-bootstrap/Carousel";

function About() {
  return (
    <div>
      <div className="position-relative">
        <img
          src="https://siwi.org/wp-content/uploads/2021/09/colorful-water-drop-splash-e1635164525186.jpg"
          alt="About Hero"
          className="w-100"
          style={{ height: "300px", objectFit: "cover", borderRadius: "8px" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-white text-center">
          <h1 className="display-4 fw-bold">About Reliance Academy</h1>
        </div>
      </div>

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
              src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/540994913_1383185923570189_6370522732359788974_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHJQIFYEFCLFMzj7M-hmQgb6s5658c0dHvqznrnxzR0e_RkW34cvadqMBl-A8IIv4nSWlQo-aB49SYOfzvUiLpQ&_nc_ohc=TCXUHQYxA9QQ7kNvwGgdHFO&_nc_oc=Adm_U7AhQpvSvT11A0kRwKJDn4VaWCzlmQnco207ZiC02KNXcgIR7UZ2MjguUSIQCXs&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=lQuggNrTlv4Nks6m83e_Hg&oh=00_AfboV5zCc-SevMHq3KwUAHZpMxXZGv9vd9Y73u4V8Ic9qA&oe=68E1A129"
              alt="Image 1"
              className="img-fluid my-3 rounded"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
            <p className="bold-italic">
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
              src="https://scontent.fnbo13-1.fna.fbcdn.net/v/t39.30808-6/539430502_1383179643570817_814307053308155235_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeFQQcz5bdAoYnWfkIW66e8fp5JNkwiD1Y6nkk2TCIPVjr_elqNYJPWZleMlWv3KgLTMe38wEa6WZyls5b5g91so&_nc_ohc=vB7-ISlRecIQ7kNvwHjTxfq&_nc_oc=AdnZQBNcQJD3MbcXmgk8y9O8tlTc3ima-BVxI4xGm_fqhFgS2VzPW0ZMCipx3tJx0MA&_nc_zt=23&_nc_ht=scontent.fnbo13-1.fna&_nc_gid=MOj7_oeGh5fcqp-zwl3h7w&oh=00_AfadZvEY7hyjJ6knwbFWRCccLFxV6SuHFscXd9j1WuzWBQ&oe=68E1A477"
              alt="Image 2"
              className="img-fluid my-3 rounded"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
            <p className="bold-italic">
              Our activities are built around growth and sustainability.
              Everything here is thoughtfully designed to enhance your child's
              experience while caring for their development.
            </p>
            <ul>
              <li>
                An interactive music program where young minds explore rhythms
                and sounds to nourish creativity.
              </li>
              <li>
                Swimming sessions for physical wellness and confidence-building
                in a safe environment.
              </li>
              <li>
                Art classes offering hands-on projects for self-expression and
                fine motor skills.
              </li>
              <li>
                Soccer games promoting teamwork, exercise, and fun outdoor play.
              </li>
              <li>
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

        <div className="my-5">
          <h2 className="text-center fw-bold">
            What Are Parents and Kids Saying?
          </h2>
          <Carousel data-bs-ride="carousel" interval={3000}>
            <Carousel.Item>
              <div className="text-center p-4">
                <p>
                  "Reliance Academy has been a game-changer. Amazing teachers!"
                  ★★★★★
                </p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-4">
                <p>"Nurturing environment. Our daughter loves it!" ★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-4">
                <p>"Fantastic programs! Highly recommend." ★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-4">
                <p>"Affordable and engaging. Son thrives here." ★★★★★</p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="text-center p-4">
                <p>"Wonderful community. Keeps us connected." ★★★★★</p>
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export default About;
