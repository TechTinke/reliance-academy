import React from "react";

// Import local images from src/assets/gallery/clubs/
import musicImg from "/gallery/clubs/music.jpg";
import swimmingImg from "/gallery/clubs/swimming.jpg";
import artImg from "/gallery/clubs/art.jpg";
import soccerImg from "/gallery/clubs/soccer.jpg";

function ClubsAndActivities() {
  return (
    <div className="container my-5">
      <h1 className="text-center fw-bold mb-4">Clubs and Activities</h1>
      <p className="text-center lead mb-5">
        At Reliance Academy, our clubs spark joy, build skills, and foster
        friendships in a supportive environment.
      </p>

      {/* Music Club */}
      <div className="row my-5 align-items-center">
        <div className="col-md-6 order-md-2">
          <img
            src={musicImg}
            alt="Music Club"
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6 order-md-1">
          <h3 className="fw-bold text-primary">Music</h3>
          <p>
            Our music club introduces children to a world of rhythms, songs, and
            instruments through engaging, interactive sessions that encourage
            participation and exploration. Kids develop fine motor skills,
            auditory discrimination, creativity, and a lifelong love for music
            while building confidence through group performances and individual
            expression in a fun, supportive atmosphere.
          </p>
        </div>
      </div>

      {/* Swimming Club */}
      <div className="row my-5 align-items-center">
        <div className="col-md-6">
          <img
            src={swimmingImg}
            alt="Swimming Club"
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6">
          <h3 className="fw-bold text-primary">Swimming</h3>
          <p>
            The swimming club focuses on water safety, basic swimming
            techniques, and enjoyable water games in a secure, supervised pool
            setting. Children enhance their physical strength, coordination, and
            self-assurance while learning essential life skills, promoting
            health, teamwork, and a positive attitude towards exercise in an
            exciting, refreshing environment tailored for young learners.
          </p>
        </div>
      </div>

      {/* Art Club */}
      <div className="row my-5 align-items-center">
        <div className="col-md-6 order-md-2">
          <img
            src={artImg}
            alt="Art Club"
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6 order-md-1">
          <h3 className="fw-bold text-primary">Art</h3>
          <p>
            In the art club, children unleash their imagination through diverse
            painting, crafting, and drawing projects using a variety of
            materials and techniques. This hands-on experience helps develop
            fine motor skills, emotional expression, and creative thinking,
            allowing kids to explore their artistic potential in a colorful,
            inspiring space that encourages innovation and self-discovery.
          </p>
        </div>
      </div>

      {/* Soccer Club */}
      <div className="row my-5 align-items-center">
        <div className="col-md-6">
          <img
            src={soccerImg}
            alt="Soccer Club"
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6">
          <h3 className="fw-bold text-primary">Soccer</h3>
          <p>
            The soccer club emphasizes fundamental skills, teamwork, and
            friendly matches on our well-maintained field, providing an
            energetic outlet for physical activity. Participants improve
            agility, strategic thinking, and sportsmanship while forming strong
            bonds with peers in a positive, inclusive group setting that
            promotes healthy competition and enjoyment of the game.
          </p>
        </div>
      </div>

      {/* Other Clubs */}
      <div className="my-5 text-center">
        <h3 className="fw-bold mb-4">Other Clubs and Activities</h3>
        <ul className="list-unstyled d-inline-block text-start">
          <li className="mb-2">Storytelling Circle</li>
          <li className="mb-2">Nature Exploration</li>
          <li className="mb-2">Dance Workshop</li>
          <li className="mb-2">Science Experiments</li>
        </ul>
      </div>
    </div>
  );
}

export default ClubsAndActivities;
