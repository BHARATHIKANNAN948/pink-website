import React from "react";
import "./index.css";
import Owner_Image from "../../../assets/img/ceo-1.jpg";

function About_Owner() {
  return (
    <>
      <div className="row mt-5 mb-5 about-owner-card">
        <div className="col-md-5 p-0">
          <div className="card border-0 rounded-0 about-owner-img">
            <img src={Owner_Image} alt="#owner-Image" className="rounded-0 about-owner-img" />
          </div>
        </div>
        <div className="col-md-7 text-start p-5">
          <div>
            <span className="home_about_highlight"></span>
            <span className="home_about_heading">Meet Our CEO</span>
          </div>
          <div className="mt-4">
            <p className="about-paragraph-page">
              Selvakumar is the visionary force behind the PINK group of
              companies — Pink Celebrity, Pink Ads, and Pink Healthcare. With
              over two decades of experience in international trade, media,
              celebrity management, medical tourism, and event production, he
              has transformed PINK into a multi-dimensional brand recognized
              globally for excellence, innovation, and trust.
            </p>
            <p className="about-paragraph-page">
              Under his leadership, PINK has flourished as a dynamic platform
              connecting industries and cultures across India, Malaysia, the
              Middle East, Africa, and beyond. His expertise spans media
              strategy, brand consulting, high-profile celebrity collaborations,
              international healthcare facilitation, and cross-border business
              development
            </p>
            <p className="about-paragraph-page">
              Selvakumar is also the founder of the World Tamil Chamber of
              Commerce (WTCC) and the Global Organisation of Tamil Origin
              (GOTO), which unite Tamil entrepreneurs and achievers worldwide
              through impactful expos, summits, and cultural festivals. Through
              ventures like MyTamilMovie.com and Edison Awards, he has created
              platforms that celebrate cinema, talent, and the Tamil identity
              with global relevance.
            </p>
            <p className="about-paragraph-page">
              Respected for his strategic thinking, cross-cultural diplomacy,
              and relentless passion for service, Selvakumar continues to lead
              PINK with a clear mission — to bridge borders, build brands, and
              create meaningful impact across industries.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default About_Owner;
