import React from "react";
import "./index.css";

function Ads_banner() {
  return (
    <>
      <div>
        <div className="d-flex justify-content-center  gap-2 mt-4">
          <div className="about_banner_heading_hignlight_code"></div>
          <div className="about_banner_container_heading">Pink Ads</div>
        </div>
        <p className="mt-3 celebrity-header-content">
          Pink Ads functions as your <strong>international advertising </strong>{" "}
          and <strong>content distribution platform.</strong>
        </p>
      </div>

      <div className="mb-4">
        <div className="text-start">
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">What it does ?</span>
        </div>

        <div className="row">
          <div className="col-md-4 mt-4">
            <div className="card p-4 text-start ads-card">
              <div className="mb-3">
                <span className="card-ads-icon">
                  <i class="ti ti-world "></i>{" "}
                </span>
              </div>
              <h6 className="card-ads-header">
                Content Acquisition & Broadcasting Rights:
              </h6>
              <p className="card-ads-content">
                You purchase content (TV shows, events, cultural programs) and
                negotiate the rights to broadcast them in various countries.{" "}
              </p>
            </div>
          </div>
          <div className="col-md-4 mt-4">
            <div className="card p-3 text-start ads-card">
              <div className="mb-3">
                <span className="card-ads-icon">
                  <i class="ti ti-users-group"></i>
                </span>
              </div>
              <h6 className="card-ads-header">TV Channel Partnerships Abroad:</h6>
              <p className="card-ads-content">
                You work directly with TV networks across Europe, Southeast
                Asia, and other regions to air content created or managed by
                your team.
              </p>
            </div>
          </div>
          <div className="col-md-4 mt-4">
            <div className="card p-3 text-start ads-card">
                 <div className="mb-3">
                <span className="card-ads-icon">
              <i class="ti ti-file-certificate"></i>
              </span>
              </div>
              <h6 className="card-ads-header">Advertisement & Campaign Production: </h6>
              <p className="card-ads-content">
                You conceptualize, script, and produce ad campaigns tailored for
                both domestic and international audiences.
              </p>
            </div>
          </div>
        </div>

        <div className="text-start mt-4">
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">Why it matters:</span>
        </div>
        <p className="text-start mt-3"> <i className="ti ti-arrow-right"></i> This expands your influence across borders and gives brands the opportunity to be seen globally—ideal for exporters, tourism boards, and service providers targeting diaspora or international clients.</p>
      </div>
    </>
  );
}

export default Ads_banner;
