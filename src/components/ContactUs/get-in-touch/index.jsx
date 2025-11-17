import React, { use, useEffect, useState } from "react";
import "./index.css";
import Get_In_Touch from "../../../assets/img/get-in-contact.jpg";
import LoginAPI from "../../../api/service";
import { toast } from "react-toastify";

function Contact_GetInTouch() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneno, setPhoneNo] = useState("");
  const [message, setMessage] = useState("");
  const [submit, setSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focused, setFocused] = useState(false);

  const ContactUsForm = async (e) => {
    e.preventDefault();
    setSubmit(true);
    if (!name || !email || !phoneno || !message) {
      return;
    }

    const Payload = {
      UserDetails: {
        UserName: name,
        Email: email,
        Phone_no: phoneno,
        Message: message,
      },
    };

    setIsSubmitting(true);

    try {
      const response = await LoginAPI.contactUs(Payload);

      if (response.apiStatus.code === "200") {
        setName("");
        setEmail("");
        setPhoneNo("");
        setMessage("");
        toast.success(response.apiStatus.message);
        setSubmit(false);
      } else {
        // toast.error(response.apiStatus.message);
      }
    } catch (error) {
      toast.error("Failed to connect to the server. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="row getintouch-full-form mb-4 mt-4">
        <div className="col-md-4 p-0">
          <div className="card border-0 rounded-0">
            <img
              src={Get_In_Touch}
              alt="get-in-touch"
              className="get-in-touch-img rounded-0"
            />
          </div>
        </div>
        <div className="col-md-8 text-start p-5">
          <div>
            <span className="home_about_highlight"></span>
            <span className="home_about_heading">Get In Touch</span>
          </div>
          <p className="mt-3">
            Please use this form to contact our team . Someone will get in touch
            shortly.
          </p>
          <form>
            <div className="row">
              <div className="col-md-6">
                <label class="custom-field three w-100">
                  <input
                    type="text"
                    placeholder=""
                    className="input-get-in-touch w-100 text-white"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <span class="placeholder-input">Name</span>
                  <span class="border-input"></span>
                </label>
                {submit && name.length == 0 ? (
                  <div className="text-danger error-message-required">
                    <span>*Name is required</span>
                  </div>
                ) : (
                  <></>
                )}
              </div>
              <div className="col-md-6">
                <label class="custom-field three w-100">
                  <input
                    type="text"
                    placeholder=""
                    className="input-get-in-touch w-100 text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <span class="placeholder-input">Gmail</span>
                  <span class="border-input"></span>
                </label>
                {submit && email.length === 0 ? (
                  <div className="text-danger error-message-required">
                    *Email is required
                  </div>
                ) : (
                  <>
                    {email.length > 0 &&
                      !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/i) && (
                        <div className="text-danger error-message-required">
                          *Invalid email format
                        </div>
                      )}
                  </>
                )}
              </div>
              <div className="col-md-6 mt-3">
                <label class="custom-field three w-100">
                  <input
                    type="text"
                    placeholder=""
                    className="input-get-in-touch w-100 text-white"
                    value={phoneno}
                    onChange={(e) => setPhoneNo(e.target.value)}
                  />
                  <span class="placeholder-input">Phone No</span>
                  <span class="border-input"></span>
                </label>
                {submit && phoneno.length == 0 ? (
                  <div className="text-danger error-message-required">
                    <span>*Phone no is required</span>
                  </div>
                ) : (
                  <></>
                )}
              </div>
              <div className="col-md-12 mt-3">
                <label
                  className={`custom-field three w-100 text-white ${
                    message ? "filled" : ""
                  }`}
                >
                  <textarea
                    className="form-control text-area-input-gettouch"
                    id="exampleFormControlTextarea1"
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                  ></textarea>
                  <span
                    className={`placeholder-text ${
                      focused || message ? "active" : ""
                    }`}
                  >
                    Message
                  </span>
                  <span className="border-input"></span>
                </label>

                {submit && message.length == 0 ? (
                  <div className="text-danger error-message-required">
                    <span>*Message is required</span>
                  </div>
                ) : (
                  <></>
                )}
              </div>
            </div>
            <div
              className="mt-4"
              onClick={ContactUsForm}
              disabled={isSubmitting}
            >
              <button className="get-in-touch-btn">
                {" "}
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact_GetInTouch;
