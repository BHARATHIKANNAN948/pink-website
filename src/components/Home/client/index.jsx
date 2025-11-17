import React from "react";
import "./index.css";
import Home_Client_Image from "../../../assets/img/home-client2.jpg";

function Home_Client() {
  return (
    <>
      <div className="container mb-4">
        <div className=" mt-4 mb-4">
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">Meet our client & partners</span>
          <h6 className="mt-4">
            Our success is defined by the success of our clients and the
            strength of our strategic partnerships. We are proud to collaborate
            with leading brands, renowned celebrities, global healthcare
            institutions, event organizers, and media networks across
            industries.
          </h6>
        </div>
        <div className="card border-0">
          <img src={Home_Client_Image} alt="Home-client-image" className="home_client_img" />
        </div>
      </div>
    </>
  );
}

export default Home_Client;
