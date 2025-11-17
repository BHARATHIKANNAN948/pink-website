import React, { useState } from "react";
import "./index.css";

function Celebrity_Banner() {
  return (
    <>
      <div className="mb-5">
        <div className="text-start">
          <div className="d-flex justify-content-center  gap-2 mt-4">
            <div className="about_banner_heading_hignlight_code"></div>
            <div className="about_banner_container_heading">Pink Celebrity</div>
          </div>
          <p className="mt-3 celebrity-header-content">
            Pink Celebrity is a dedicated celebrity management wing of your
            organization that connects well-known personalities with brands,
            events, and campaigns.{" "}
          </p>
        </div>

        <div>
          <div className="text-start mb-3">
            <span className="home_about_highlight"></span>
            <span className="home_about_heading">What it does ?</span>
          </div>

          <div className="row">
            <div className="col-md-4 mt-5 mb-5 d-flex justify-content-center">
              <div class="card border-0 text-start celebrity-does-card-main">
                <div class="content-card-does">
                  <h6>Celebrity Endorsements:</h6>
                  <p class="para-card-does mb-0">
                    You arrange for public figures film stars, influencers, or
                    other high-profile names to endorse products or services,
                    thereby increasing trust and visibility for the brand.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mt-5 mb-5 d-flex justify-content-center">
              <div class="card border-0 text-start celebrity-does-card-main">
                <div class="content-card-does">
                  <h6>Grand Product Launches:</h6>
                  <p class="para-card-does mb-4">
                    You coordinate large-scale, star-studded events where
                    celebrities unveil or promote new products, adding glamour
                    and public interest.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mt-5 mb-5 d-flex justify-content-center">
              <div class="card border-0 text-start celebrity-does-card-main">
                <div class="content-card-does">
                  <h6>Brand Ambassador Campaigns:</h6>
                  <p class="para-card-does mb-4">
                    You help companies associate with a celebrity long-term as
                    the "face of the brand," ensuring consistent and powerful
                    brand identity.{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mt-4 text-start">
            <span className="home_about_highlight"></span>
            <span className="home_about_heading">
              Where this is showcased :
            </span>
          </div>
          <p className=" text-start celebrity-showcase-content mt-3">
            Your expertise is visible in major events like:
          </p>

          <div className="row">
            <div className="col-md-3 mb-3 text-start ">
              <div className="card p-3 celebrity-card-showcase">
                <h6 className="celebrity-showcase-card-header">
                  Edison Awards{" "}
                </h6>
                <p className="celebrity-showcase-card-content mb-4">
                  Celebrating excellence in entertainment.{" "}
                </p>
              </div>
            </div>
            <div className="col-md-3 mb-3 text-start">
              <div className="card p-3 celebrity-card-showcase">
                <h6 className="celebrity-showcase-card-header">GOTO Meets </h6>
                <p className="celebrity-showcase-card-content mb-0">
                  Business networking with the global Tamil community.
                </p>
              </div>
            </div>
            <div className="col-md-3 mb-3 text-start ">
              <div className="card p-3 celebrity-card-showcase">
                <h6 className="celebrity-showcase-card-header">
                  International Business Summits
                </h6>
                <p className="celebrity-showcase-card-content mb-4">
                  Where business meets glamour.{" "}
                </p>
              </div>
            </div>
            <div className="col-md-3 mb-3 text-start ">
              <div className="card p-3 celebrity-card-showcase">
                <h6 className="celebrity-showcase-card-header">
                  IT & Innovation Conferences
                </h6>
                <p className="celebrity-showcase-card-content mb-0">
                  Where tech brands use celebrity influence to enhance brand
                  reach.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mt-4 text-start">
            <span className="home_about_highlight"></span>
            <span className="home_about_heading">Why it matters ?</span>
          </div>
          <p className="mt-3 text-start">
            <i className="ti ti-arrow-right"></i> Celebrity presence not only
            elevates the brand image but also drives massive media attention and
            public engagement, which is vital for product outreach and brand
            loyalty.
          </p>
        </div>
      </div>
    </>
  );
}

export default Celebrity_Banner;
