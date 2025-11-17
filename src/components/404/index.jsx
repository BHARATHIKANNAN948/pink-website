import React from "react";
import { Link } from "react-router-dom";
import "./index.css";
import VideoGif from '../../assets/videos/404.png';

function PageNotFound() {
  return (
    <>
      <div className="notfound-error-page p-5 mt-5">
        <div>
           {/* <video
            width="320"
            height="240"
            src={VideoGif}
            autoPlay
            muted
            loop
            playsInline
            className="mb-4"
          /> */}
          <img src={VideoGif} alt="" height="300" />
          <h1 className="oops-error-page">Oops!</h1>
          <h5 className="oops-title">PAGE NOT FOUND</h5>
          <p className="oops-description">
            The page you are looking for might have been removed <br />
            had its name changed or is temporarily unavailable.
          </p>
          <Link to={"/"}>
            {" "}
            <button className="oops-button">GO TO HOMEPAGE</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default PageNotFound;
