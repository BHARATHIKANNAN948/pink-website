import React, { useEffect, useState } from "react";
import "./index.css";
import Celebrity_Card_Image from "../../../assets/img/l-1.jpg";
import Celebrity_Card_Image2 from "../../../assets/img/thiruvalluvar.jpg";
import Celebrity_Card_Image3 from "../../../assets/img/Editionaward.jpg";
import Celebrity_Card_Image4 from "../../../assets/img/conferance.jpg";
import { Link } from "react-router-dom";
import LoginAPI from "../../../api/service";
import { baseURL } from "../../../api/api";

function Event_Component() {
  const [pastlist, setMediaList] = useState([]);
  const [upcominglist, setUpcomingList] = useState([]);
  const [loading, setLoading] = useState(false);

  const PastEventsList = async (page) => {
    setLoading(true);
    try {
      const responseData = await LoginAPI.pastEventList({
        pageIndex: 0,
        dataLength: 2,
      });
      if (responseData.apiStatus.code === "200") {
        setMediaList(responseData.responseData.EventData);
      } else {
        // toast.error(responseData.apiStatus.message);
      }
    } catch {
      // toast.error("An error occurred while fetching the list.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    PastEventsList();
  }, []);

   const UpcomingEventsList = async (page) => {
    setLoading(true);
    try {
      const responseData = await LoginAPI.upcomingEventList({
        pageIndex: 0,
        dataLength: 2,
      });
      if (responseData.apiStatus.code === "200") {
        setUpcomingList(responseData.responseData.EventData);
      } else {
        // toast.error(responseData.apiStatus.message);
      }
    } catch {
      // toast.error("An error occurred while fetching the list.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    UpcomingEventsList();
  }, []);

  return (
    <>
      <div className="container mt-5 mb-5">
        <div className="row">
          {pastlist.length > 0 && (
          <div className="col-md-6 col-sm-6 col-lg-6 border p-3">
            <div className="text-start">
              <span className="home_about_highlight"></span>
              <span className="home_about_heading">Past Events: </span>
            </div>
            <div class="row">
              {pastlist.map((value, index) => (
                <div class="col-md-6 col-sm-6 col-lg-6" key={index}>
                  <div class="box-wrapper">
                    <figure class="shape-box shape-box_half">
                      <img
                        src={
                          value.path
                            ? `${baseURL}${value.path}`
                            : "past-event-img"
                        }
                        alt="past-event-img"
                        className="rounded-0"
                      />
                      <div class="brk-abs-overlay z-index-0 bg-black opacity-60"></div>
                      <figcaption>
                        <div class="show-cont">
                          {/* <h3 class="card-no">01</h3> */}
                          <h4 class="card-main-title">{value.title}</h4>
                        </div>
                        <p
                          class="card-content"
                          dangerouslySetInnerHTML={{
                            __html: value.description,
                          }}
                        ></p>
                      </figcaption>
                      <span class="after"></span>
                    </figure>
                  </div>
                </div>
              ))}
              <div className="col-md-12 text-end">
                <Link to={"/past/event/list"}>
                  <button className="event-home-btn">View More...</button>
                </Link>
              </div>
            </div>
          </div>
          )}
          {upcominglist.length > 0 && (
          <div className="col-md-6 col-sm-6 col-lg-6 border border-start-0 p-3">
            <div className="text-start">
              <span className="home_about_highlight"></span>
              <span className="home_about_heading">Upcoming Events: </span>
            </div>
            <div class="row">
              {upcominglist.map((value, index) => (
                <div class="col-md-6 col-sm-6 col-lg-6" key={index}>
                  <div class="box-wrapper">
                    <figure class="shape-box shape-box_half">
                      <img
                        src={
                          value.path
                            ? `${baseURL}${value.path}`
                            : "upcoming-event-img"
                        }
                        alt="upcoming-event-img"
                         className="rounded-0"
                      />
                      <div class="brk-abs-overlay z-index-0 bg-black opacity-60"></div>
                      <figcaption>
                        <div class="show-cont">
                          {/* <h3 class="card-no">01</h3> */}
                          <h4 class="card-main-title">{value.title}</h4>
                        </div>
                        <p
                          class="card-content"
                          dangerouslySetInnerHTML={{
                            __html: value.description,
                          }}
                        ></p>
                      </figcaption>
                      <span class="after"></span>
                    </figure>
                  </div>
                </div>
              ))}
              <div className="col-md-12 text-end">
                <Link to={"/upcoming/event/list"}>
                  <button className="event-home-btn">View More...</button>
                </Link>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Event_Component;
