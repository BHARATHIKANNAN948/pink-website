import React from "react";
import "./index.css";

function About_Banner() {
  return (
    <>
      <div className="d-flex justify-content-center gap-2 mt-4">
        <div className="about_banner_heading_hignlight_code"></div>
        <div className="about_banner_container_heading">About Us</div>
      </div>
      <div>
        <p className="about-banner-content">
          Pink Celebrity is a multi-faceted brand committed to creating
          impactful experiences across entertainment, advertising, and
          healthcare. With a strong presence in India and Malaysia, we connect
          people, ideas, and industries through high-profile events and
          meaningful collaborations.{" "}
        </p>
      </div>
    </>
  );
}

export default About_Banner;
