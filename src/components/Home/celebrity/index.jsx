import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import Celebrity_Img from "../../../assets/img/home-cele-new.jpg";
import Broadcast_Img from "../../../assets/img/home-media-new.jpg";
import Health_Img from "../../../assets/img/home-health.avif";
import { Link } from "react-router-dom";

function Home_Celebrity() {
  const [activeTab, setActiveTab] = useState("all");
  const indicatorRef = useRef(null);
  const tabRefs = {
    all: useRef(null),
    brow: useRef(null),
    lashes: useRef(null),
  };

  useEffect(() => {
    const el = tabRefs[activeTab]?.current;
    if (el && indicatorRef.current) {
      indicatorRef.current.style.width = `${el.offsetWidth}px`;
      indicatorRef.current.style.left = `${el.offsetLeft}px`;
    }
  }, [activeTab]);
  return (
    <>
      <div className="container mt-5 mb-4">
        <div>
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">What We Do</span>
          <p className="mt-3">
            we provide end-to-end solutions in four powerful industries:
            Celebrity Management, Event Planning, Media & Content Broadcasting,
            and Medical Tourism & Healthcare Promotion. Our goal is to help
            clients grow their brand, reach wider audiences, and create
            unforgettable experiences both online and offline.
          </p>
        </div>

        <div className="home_tabs_container">
          <div className="home_we_do_tabs">
            <span
              ref={tabRefs.all}
              className={`home_we_do_tab ${
                activeTab === "all" ? "active" : ""
              }`}
              onClick={() => setActiveTab("all")}
            >
              Celebrity Management & Events
            </span>
            <span
              ref={tabRefs.brow}
              className={`home_we_do_tab ${
                activeTab === "brow" ? "active" : ""
              }`}
              onClick={() => setActiveTab("brow")}
            >
              Media & Content Broadcasting
            </span>
            <span
              ref={tabRefs.lashes}
              className={`home_we_do_tab ${
                activeTab === "lashes" ? "active" : ""
              }`}
              onClick={() => setActiveTab("lashes")}
            >
              Medical Tourism & Healthcare Promotion
            </span>
            <div ref={indicatorRef} className="home_we_do_indicator"></div>
          </div>

          <div className="home_we_do_tab_content mt-4">
            {activeTab === "all" && (
              <div className="row">
                <div className="col-md-6 p-0">
                  <div className="card border-0">
                    <img src={Celebrity_Img} alt="No_Image" className="rounded-0" />
                  </div>
                </div>
                <div className="col-md-6 home_celebrity_content_container p-4 text-start">
                  <div>
                    <span className="home_celebrity_highlight"></span>
                    <span className="home_celebrity_header">
                      Celebrity Management Services
                    </span>
                  </div>
                  <p className="home_celebrity_content_para mt-3">
                    We specialize in celebrity bookings, endorsement deals,
                    talent PR, and influencer marketing. Whether you need a
                    Bollywood actor, TV star, musician, or athlete, we connect
                    you with the right talent for your event, campaign, or brand
                    activation.
                  </p>
                  <p className="home_celebrity_content_para">
                    we offer premium celebrity management services designed to
                    elevate your brand, events, and marketing campaigns. Our
                    experienced team specializes in connecting businesses, event
                    organizers, and media agencies with top-tier celebrities,
                    public figures, and influencers from various industries.
                  </p>
                  {/* <p className="home_celebrity_content_para">
                    Whether you're planning a celebrity appearance, a brand
                    endorsement, a TV commercial, or a social media campaign, we
                    handle everything from negotiation to logistics ensuring a
                    smooth, professional experience every time.
                  </p> */}
                  <Link to={"/celebrity-pink"}>
                    <button className="home_celebrity_button">
                      Learn More
                    </button>
                  </Link>
                </div>
              </div>
            )}
            {activeTab === "brow" && (
              <div className="row">
                <div className="col-md-6 p-0">
                  <div className="card border-0">
                    <img src={Broadcast_Img} alt="No_Image" />
                  </div>
                </div>
                <div className="col-md-6 home_celebrity_content_container p-4 text-start">
                  <div>
                    <span className="home_celebrity_highlight"></span>
                    <span className="home_celebrity_header">
                      Media & Content Broadcasting Services
                    </span>
                  </div>
                  <p className="home_celebrity_content_para mt-2">
                    Our in-house media experts produce and broadcast content for
                    TV, social media, and digital platforms. We deliver video
                    production, branding campaigns, live streaming, and
                    advertising services to boost your brand visibility and
                    engagement.
                  </p>
                  <p className="home_celebrity_content_para">
                    In today's digital-first world, content is more powerful
                    than ever and at PINK, we help brands harness that power
                    through high-impact media production, broadcasting, and
                    digital content marketing solutions.
                  </p>

                  <p className="home_celebrity_content_para">
                    Our expert media team combines creative storytelling with
                    cutting-edge technology to craft compelling content that
                    resonates with audiences and delivers real results across
                    platforms like TV, YouTube, Instagram, Facebook, and OTT
                    services.
                  </p>
                  <Link to={"/ads-pink"}>
                    <button className="home_celebrity_button">
                      Learn More
                    </button>
                  </Link>
                </div>
              </div>
            )}
            {activeTab === "lashes" && (
              <div className="row">
                <div className="col-md-6 p-0">
                  <div className="card border-0">
                    <img src={Health_Img} alt="No_Image" />
                  </div>
                </div>
                <div className="col-md-6 home_celebrity_content_container p-4 text-start">
                  <div>
                    <span className="home_celebrity_highlight"></span>
                    <span className="home_celebrity_header">
                      Medical Tourism & Healthcare Services
                    </span>
                  </div>
                  <p className="home_celebrity_content_para mt-2">
                    We assist international patients in accessing world-class
                    treatment in top hospitals. From visa assistance and travel
                    arrangements to hospital coordination and post-care support,
                    we manage the entire journey with confidentiality and care.
                  </p>
                  <p className="home_celebrity_content_para">
                    we specialize in medical tourism services and global
                    healthcare promotion, connecting international patients with
                    world-class hospitals, specialist doctors, and advanced
                    treatment options in trusted medical destinations. Our
                    services are tailored to meet the medical, travel, and
                    cultural needs of patients from across the globe—ensuring a
                    safe, stress-free, and cost-effective medical journey.
                  </p>
                  <Link to={"/healthcare-pink"}>
                    <button className="home_celebrity_button">
                      Learn More
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home_Celebrity;
