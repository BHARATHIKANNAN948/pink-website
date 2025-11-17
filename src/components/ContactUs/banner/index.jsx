import React from "react";
import "./index.css";
import Contact_Image from "../../../assets/img/contact-support.png";

function ContactUs_Banner() {
  return (
    <>
      <div className="row mb-5 text-start">
        <div className="col-md-12">
          <div className="d-flex justify-content-center gap-2 mt-4">
            <div className="about_banner_heading_hignlight_code"></div>
            <div className="about_banner_container_heading">Contact Us</div>
          </div>
          <div>
            <p className="about-banner-content text-center">
              We'd love to hear from you. Reach out for collaborations,
              bookings, or partnerships:
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="contact-address-card">
            <p>
              {" "}
              <i class="ti ti-map-pin contact-mail-icon"></i>{" "}
            </p>
            <h6 className="contact-address-heading">Our Address In India :</h6>
            <p className="contact-address-content">
              #315K, 2nd Floor, Ten Square Mall, #64, Jawaharlal Nehru Road,
              Koyembedu, Chennai – 600 107
            </p>
            <p className="m-0 contact-address-number">
              <i class="ti ti-phone footer-pink-name1"></i> +91 7299992999
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="contact-address-card">
            <p>
              {" "}
              <i class="ti ti-map-pin contact-mail-icon"></i>{" "}
            </p>
            <h6 className="contact-address-heading">
              Our Address In Malaysia :
            </h6>
            <p className="contact-address-content">
              No: 45 M, Jalan Thambapillay 50450,<br /> Kuala Lumpur{" "}
            </p>
            <p className="contact-address-number m-0">
              <i class="ti ti-phone footer-pink-name1"></i> +60166167708
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="contact-address-card">
            <p>
              {" "}
              <i class="ti ti-mail contact-mail-icon"></i>
            </p>
            <h6 className="contact-address-heading">Contact Mail Id :</h6>
            <p className="contact-main-btm"> pinkadsglobal@gmail.com </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUs_Banner;
