import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import Banner_Image from "../../../assets/img/bannerImage1.jpeg";
import Banner_Image1 from "../../../assets/img/bannernew2.jpg";
import Banner_Image2 from "../../../assets/img/bannernew1.jpg";
import LoginAPI from "../../../api/service";
import { baseURL } from "../../../api/api";
function Home_Banner() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const moveNext = () => {
      const items = slider.querySelectorAll(".item");
      if (items.length > 0) {
        slider.appendChild(items[0]);
      }
    };

    const handleClick = (e) => {
      const items = slider.querySelectorAll(".item");
      if (e.target.matches(".next")) {
        slider.appendChild(items[0]);
      } else if (e.target.matches(".prev")) {
        slider.insertBefore(items[items.length - 1], items[0]);
      }
    };

    const interval = setInterval(moveNext, 7000);
    document.addEventListener("click", handleClick);

    return () => {
      clearInterval(interval);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  const [list, setBannerList] = useState([]);
  const [loading, setLoading] = useState(false);

  const GalleryImageList = async (page) => {
    setLoading(true);
    try {
      const responseData = await LoginAPI.bannerList({
        pageIndex: 0,
        dataLength: 20,
      });
      if (responseData.apiStatus.code === "200") {
        setBannerList(responseData.responseData.ContantList);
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
    GalleryImageList();
  }, []);

  return (
    <>
      <div className="banner-container">
        <ul className="slider" ref={sliderRef}>
          {loading ? (
            <div className="gallery-loading p-5 mt-5 mb-5">
              <span className="loader"></span>
            </div>
          ) : (
            list.map((slide, index) => (
              <li
                className="item"
                key={index}
                style={{ backgroundImage: `url('${baseURL + slide.path}')` }}
              >
                <div className="content text-start">
                  <div className="d-flex gap-4">
                    <h6 className="banner_container_heading">{slide.title}</h6>
                  </div>
                  <h6
                    className="banner-heading-sub mt-3"
                    dangerouslySetInnerHTML={{ __html: slide.description }}
                  ></h6>
                </div>
              </li>
            ))
          )}
        </ul>
        {list.length > 0 && (
          <nav className="nav-banner">
            <i
              className="ti ti-arrow-left btn prev"
              name="arrow-back-outline"
            ></i>
            <i
              className="ti ti-arrow-right btn next"
              name="arrow-forward-outline"
            ></i>
          </nav>
        )}
      </div>
    </>
  );
}

export default Home_Banner;
