import React from "react";
// import About_Image from "../../../assets/img/home-about.jpg";
import About_Image from "../../../assets/img/home-about-whu.jpg";
import "./index.css";
import { Link } from "react-router-dom";

function Home_about() {
  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-3">
            <div className="card border-0">
              <img src={About_Image} alt="" />
            </div>
          </div>
          <div className="col-md-9 text-start p-3">
            <span className="home_about_highlight"></span>
            <span className="home_about_heading">About Us</span>
            <p className="mt-4 home_about_para">
              PINK CELEBRITY | PINK ADS | PINK HEALTHCARE
            </p>
            <p className="home_about_para">
              A Collective of Many Strengths, One Unified Vision 
            </p>
            <p className=" home_about_para">
             The PINK brand
              is a multi-faceted enterprise committed to creating impactful
              experiences across entertainment, advertising, and healthcare.
              With a strong and growing presence in India and Malaysia, the PINK
              ecosystem connects people, ideas, and industries through
              high-profile events, strategic media campaigns, and global health
              initiatives.
            </p>
            <Link to={"/about-us"}>
              <button className="mt-4 home_about_button">Learn More</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home_about;
