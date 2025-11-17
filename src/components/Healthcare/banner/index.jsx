import React from "react";
import "./index.css";
import CardImage01 from "../../../assets/img/mick.jpg";
import CardImage02 from "../../../assets/img/health-care-card.jpg";
import CardImage03 from "../../../assets/img/card-health3.jpg";
import CardImage04 from "../../../assets/img/card-health4.jpg";

function Pinl_HealthCare() {
  return (
    <>
      <div>
        <div className="d-flex justify-content-center  gap-2 mt-4">
          <div className="about_banner_heading_hignlight_code"></div>
          <div className="about_banner_container_heading">Pink Healthcare</div>
        </div>
        <p className="mt-3 celebrity-header-content">
          Pink Healthcare is your{" "}
          <strong>medical tourism and healthcare promotion arm</strong>, focused
          on connecting international patients with India’s healthcare
          excellence.
        </p>
      </div>

      <div className="mb-4">
        <div className="text-start">
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">What it does ?</span>
        </div>

        <div class="site__wrapper">
          <div class="grid">
            <div class="card border-0 rounded-0 bg-transparent">
              <div class="card__image">
                <img src={CardImage01} alt="" />

                <div class="card__overlay card__overlay--indigo">
                  <div class="card__overlay-content">
                    <div class="card__meta text-start text-white">
                      <h6 className="card-ads-header">
                        Content Acquisition & Broadcasting Rights:
                      </h6>
                      <p className="card-ads-content">
                        You purchase content (TV shows, events, cultural
                        programs) and negotiate the rights to broadcast them in
                        various countries.{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid">
            <div class="card border-0 rounded-0 bg-transparent">
              <div class="card__image">
                <img src={CardImage02} alt="" />

                <div class="card__overlay card__overlay--blue">
                  <div class="card__overlay-content">
                    <div class="card__meta text-white text-start">
                      <h6 className="card-ads-header">
                        TV Channel Partnerships Abroad:
                      </h6>
                      <p className="card-ads-content">
                        You work directly with TV networks across Europe,
                        Southeast Asia, and other regions to air content created
                        or managed by your team.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid">
            <div class="card border-0 rounded-0 bg-transparent">
              <div class="card__image">
                <img src={CardImage03} alt="" />

                <div class="card__overlay card__overlay--indigo">
                  <div class="card__overlay-content">
                    <div class="card__meta text-start text-white">
                      <h6 className="card-ads-header">
                        Advertisement & Campaign Production:{" "}
                      </h6>
                      <p className="card-ads-content">
                        You conceptualize, script, and produce ad campaigns
                        tailored for both domestic and international audiences.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid">
            <div class="card border-0 rounded-0 bg-transparent">
              <div class="card__image">
                <img src={CardImage04} alt="" />

                <div class="card__overlay card__overlay--blue">
                  <div class="card__overlay-content">
                    <div class="card__meta text-start text-white">
                      <h6 className="card-ads-header">
                        Advertisement & Campaign Production:{" "}
                      </h6>
                      <p className="card-ads-content">
                        You conceptualize, script, and produce ad campaigns
                        tailored for both domestic and international audiences.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="grid">
            <div class="card border-0 rounded-0 bg-transparent">
              <div class="card__image">
                <img src="https://unsplash.it/400/300?image=100" alt="" />

                <div class="card__overlay card__overlay--blue">
                  <div class="card__overlay-content">
                    <div class="card__meta text-white text-start">
                      <h6 className="card-ads-header">
                        Clinical Content Production & Broadcasting:
                      </h6>
                      <p className="card-ads-content">
                        You produce and distribute educational health content,
                        patient success stories, and expert interviews for TV
                        and online media channels in multiple regions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-start mt-4">
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">Why it matters:</span>
        </div>
        <p className="text-start mt-3">
          {" "}
          <i className="ti ti-arrow-right"></i> You serve as a bridge between
          countries helping people receive quality treatment while positioning
          India as a global healthcare hub. You also contribute to the
          visibility and growth of Indian hospitals in the international medical
          tourism sector.
        </p>
      </div>
    </>
  );
}

export default Pinl_HealthCare;
