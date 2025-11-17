import React from "react";
import "./index.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="footer-container">
        <div className="footer-top">
          <div className="container pt-2">
            <div class="row text-start">
              <div class="col-md-3 footer-about">
                <div>
                  <span className="home_celebrity_highlight-footer"></span>
                  <span className="home_celebrity_header">About Us</span>
                </div>
                <p className="mt-2 footer-content-first mx-3">
                  <span className="footer-pink-name">Pink</span> is a global
                  agency specializing in Celebrity Management, Event Planning,
                  Media Production, and Medical Tourism Services. We deliver
                  innovative solutions that connect brands, talent, and
                  healthcare providers worldwide.
                </p>
              </div>

              <div class="col-md-2 footer-links">
                <div>
                  <span className="home_celebrity_highlight-footer"></span>
                  <span className="home_celebrity_header">Quick Links</span>
                </div>
                <ul className="footer-li">
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/about-us"}
                    >
                      <i class="ti ti-chevron-right"></i> About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/celebrity-pink"}
                    >
                      <i class="ti ti-chevron-right"></i> Pink Celebrity
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/ads-pink"}
                    >
                      <i class="ti ti-chevron-right"></i> Pink Ads
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/healthcare-pink"}
                    >
                      <i class="ti ti-chevron-right"></i> Pink Healthcare
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/contact-us"}
                    >
                      <i class="ti ti-chevron-right"></i> Contact Us
                    </Link>
                  </li>
                </ul>
              </div>

              <div class="col-md-4 footer-services">
                <div>
                  <span className="home_celebrity_highlight-footer"></span>
                  <span className="home_celebrity_header">Our Services</span>
                </div>
                <ul className="footer-li">
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/celebrity-pink"}
                    >
                      <i class="ti ti-chevron-right"></i> Celebrity Management &
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/ads-pink"}
                    >
                      <i class="ti ti-chevron-right"></i> Media & Content
                      Broadcasting
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-hermon-link-category"
                      to={"/healthcare-pink"}
                    >
                      <i class="ti ti-chevron-right"></i> Medical Tourism &
                      Healthcare Promotion
                    </Link>
                  </li>
                </ul>

                <div>
                  <span className="home_celebrity_highlight-footer"></span>
                  <span className="home_celebrity_header">Follow Us</span>
                </div>
                <ul className="footer-social-media">
                  <li>
                    <Link
                      to="https://www.facebook.com/"
                      target="_blank"
                      className="footer-social-link"
                    >
                      <i className="ti ti-brand-facebook"></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="https://www.linkedin.com/"
                      target="_blank"
                      className="footer-social-link"
                    >
                      <i class="ti ti-brand-linkedin"></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="https://twitter.com/"
                      target="_blank"
                      className="footer-social-link"
                    >
                      <i className="ti ti-brand-x"></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="https://www.instagram.com/"
                      target="_blank"
                      className="footer-social-link"
                    >
                      <i className="ti ti-brand-instagram"></i>
                    </Link>
                  </li>
                </ul>
              </div>

              <div class="col-md-3 footer-contact">
                <div>
                  <span className="home_celebrity_highlight-footer"></span>
                  <span className="home_celebrity_header">Contact Us</span>
                </div>
                <p className="d-flex gap-1 mt-2 mx-3">
                  <div>
                    <i class="ti ti-map-pin footer-pink-name"></i>
                  </div>
                  <div className="footer-content-first">
                    315K, 2nd Floor, Ten Square Mall, 64, Jawaharlal Nehru Road,
                    Koyembedu, Chennai – 600 107
                  </div>
                </p>
                <p className="mx-3">
                  <i class="ti ti-phone footer-pink-name"></i> +91 7299992999
                </p>
                <p className="mx-3">
                <i class="ti ti-mail footer-pink-name"></i> <Link
                  className="footer-hermon-link1"
                  to="mailto:pinkadsglobal@gmail.com"
                >
                  pinkadsglobal@gmail.com
                </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom p-1">
          <p className="pt-2">
            <strong> © {new Date().getFullYear()}</strong>, All rights reserved{" "}
            <span className="footer-pink-name">
              <strong>Pink</strong>
            </span>
            . Designed & Developed by{" "}
            <span>
              <Link
                to={"https://hermonsolutions.com"}
                target="blank"
                className="footer-hermon-link"
              >
                <strong>Hermon Solutions</strong>
              </Link>
            </span>
            .
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
