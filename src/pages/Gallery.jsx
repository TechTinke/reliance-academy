import React from "react";

// Clubs images
import club1 from "/gallery/clubs/club1.jpg";
import club2 from "/gallery/clubs/club2.jpg";
import club3 from "/gallery/clubs/club3.jpg";
import club4 from "/gallery/clubs/club4.jpg";
import club5 from "/gallery/clubs/club5.jpg";
import club6 from "/gallery/clubs/club6.jpg";
import club7 from "/gallery/clubs/club7.jpg";
import club8 from "/gallery/clubs/club8.jpg";
import club9 from "/gallery/clubs/club9.jpg";
import club10 from "/gallery/clubs/club10.jpg";
import club11 from "/gallery/clubs/club11.jpg";
import club12 from "/gallery/clubs/club12.jpg";
import club13 from "/gallery/clubs/club13.jpg";
import club14 from "/gallery/clubs/club14.jpg";
import club15 from "/gallery/clubs/club15.jpg";
import club16 from "/gallery/clubs/club16.jpg";
import club17 from "/gallery/clubs/club17.jpg";
import club18 from "/gallery/clubs/club18.jpg";
import club19 from "/gallery/clubs/club19.jpg";
import club20 from "/gallery/clubs/club20.jpg";

// Events images
import event1 from "/gallery/events/event1.jpg";
import event2 from "/gallery/events/event2.jpg";
import event3 from "/gallery/events/event3.jpg";
import event4 from "/gallery/events/event4.jpg";
import event5 from "/gallery/events/event5.jpg";
import event6 from "/gallery/events/event6.jpg";
import event7 from "/gallery/events/event7.jpg";
import event8 from "/gallery/events/event8.jpg";
import event9 from "/gallery/events/event9.jpg";
import event10 from "/gallery/events/event10.jpg";
import event11 from "/gallery/events/event11.jpg";
import event12 from "/gallery/events/event12.jpg";
import event13 from "/gallery/events/event13.jpg";
import event14 from "/gallery/events/event14.jpg";
import event15 from "/gallery/events/event15.jpg";

function Gallery() {
  return (
    <div className="container my-5">
      <h1 className="text-center fw-bold mb-5">Gallery</h1>

      {/* ==================== Clubs & Activities ==================== */}
      <section id="clubs" className="mb-5">
        <h2 className="fw-bold mb-4">Clubs & Activities</h2>
        <div className="row g-3">
          {[
            club1,
            club2,
            club3,
            club4,
            club5,
            club6,
            club7,
            club8,
            club9,
            club10,
            club11,
            club12,
            club13,
            club14,
            club15,
            club16,
            club17,
            club18,
            club19,
            club20,
          ].map((src, idx) => (
            <div key={idx} className="col-6 col-md-4 col-lg-3">
              <img
                src={src}
                alt={`Club ${idx + 1}`}
                className="img-fluid rounded shadow-sm"
                style={{ height: "180px", width: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ========================= Events ========================= */}
      <section id="events">
        <h2 className="fw-bold mb-4">Events</h2>
        <div className="row g-4">
          {/* Event images only — videos removed */}
          {[
            event1,
            event2,
            event3,
            event4,
            event5,
            event6,
            event7,
            event8,
            event9,
            event10,
            event11,
            event12,
            event13,
            event14,
            event15,
          ].map((src, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <img
                src={src}
                alt={`Event ${idx + 1}`}
                className="img-fluid rounded shadow-sm"
                style={{ height: "250px", width: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
