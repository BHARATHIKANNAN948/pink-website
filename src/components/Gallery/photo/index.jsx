import React from "react";
import "./index.css";
function PhotoGallery() {
  return (
    <>
      <div className="d-flex justify-content-center gap-2 mt-4">
        <div className="about_banner_heading_hignlight_code"></div>
        <div className="about_banner_container_heading">Gallery Photo</div>
      </div>
      <div>
        <p className="about-banner-content">
          Discover memorable moments from our journey. From star-studded events
          to grand ceremonies, our gallery captures it all. Celebrity
          appearances, awards, and conferences, each photo tells a story of
          success. Experience the highlights with us.{" "}
        </p>
      </div>
      <div className="row mb-3">
        <div className="col-md-4 mt-3">
          <div className="glphoto-bg award-card text-white p-4">
            <div className="d-flex justify-content-between align-items-start">
              <div className="award-icon bg-danger rounded p-2">
                <i class="fa-solid fa-icons text-white"></i>
              </div>
              <div className="glphotodate small text-end">13 Aug 2019</div>
            </div>
            <div className="mt-4 text-start">
              <h6 className="glphototcnt">Winner</h6>
              <h4 className="fw-bold">Best Photo Album</h4>
              <h6 className="glphototcnt">2018-19</h6>
            </div>
            <div className="mt-4 small text-start">Mumbai, India</div>
            <div className="abstract-pattern"></div>
          </div>
        </div>
        <div className="col-md-4 mt-3">
          <div className="glphoto-bg award-card text-white p-4">
            <div className="d-flex justify-content-between align-items-start">
              <div className="award-icon bg-success rounded p-2">
                <i class="fa-regular fa-file-video text-white"></i>
              </div>
              <div className="glphotodate small text-end">13 Aug 2019</div>
            </div>
            <div className="mt-4 text-start">
              <h6 className="glphototcnt">Winner</h6>
              <h4 className="fw-bold">Best Video Album</h4>
              <h6 className="glphototcnt">2018-19</h6>
            </div>
            <div className="mt-4 small text-start">Chennai, India</div>
            <div className="abstract-pattern1"></div>
          </div>
        </div>
        <div className="col-md-4 mt-3">
          <div className="glphoto-bg award-card text-white p-4">
            <div className="d-flex justify-content-between align-items-start">
              <div className="award-icon bg-danger rounded p-2">
                <i class="fa-solid fa-icons text-white"></i>
              </div>
              <div className="glphotodate small text-end">13 Aug 2019</div>
            </div>

            <div className="mt-4 text-start">
              <h6 className="glphototcnt">Winner</h6>
              <h4 className="fw-bold">Best Photo Album</h4>
              <h6 className="glphototcnt">2018-19</h6>
            </div>

            <div className="mt-4 small text-start">Mumbai, India</div>

            <div className="abstract-pattern"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PhotoGallery;
