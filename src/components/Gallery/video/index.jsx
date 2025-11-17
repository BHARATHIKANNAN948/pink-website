import React, { useEffect, useState } from "react";
import "./index.css";
import LoginAPI from "../../../api/service";
import { Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";

function VideoSlider() {
  const [list, setVideoList] = useState([]);
  const [id, setGetId] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const recordsPerPage = 8;
  const [loading, setLoading] = useState("");
  function stripHtmlTags(str) {
    if (!str) return "";
    return str.replace(/<[^>]*>/g, "");
  }

  const VideoList = async (page) => {
    setLoading(true);
    try {
      const responseData = await LoginAPI.videoList({
        pageIndex: page - 1,
        dataLength: recordsPerPage,
      });
      if (responseData.apiStatus.code === "200") {
        setVideoList(responseData.responseData.ContantList);
        setGetId(responseData.responseData.ContantList.id);
        const totalRecords = responseData.responseData.totalRecordCount;
        setTotalRecords(totalRecords);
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
    VideoList(currentPage);
  }, [currentPage]);

  // Pagination Method
  const totalPages = Math.ceil(totalRecords / recordsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const renderPaginationItems = () => {
    let items = [];
    const maxPageNumbersToShow = 3;
    const halfRange = Math.floor(maxPageNumbersToShow / 2);

    let startPage, endPage;
    if (totalPages <= maxPageNumbersToShow) {
      startPage = 1;
      endPage = totalPages;
    } else if (currentPage <= halfRange) {
      startPage = 1;
      endPage = maxPageNumbersToShow;
    } else if (currentPage + halfRange >= totalPages) {
      startPage = totalPages - maxPageNumbersToShow + 1;
      endPage = totalPages;
    } else {
      startPage = currentPage - halfRange;
      endPage = currentPage + halfRange;
    }

    if (startPage > 1) {
      items.push(
        <Pagination.Item
          key="1"
          active={1 === currentPage}
          onClick={() => handlePageChange(1)}
        >
          1
        </Pagination.Item>
      );
      if (startPage > 2) {
        items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
      }
    }

    for (let number = startPage; number <= endPage; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => handlePageChange(number)}
        >
          {number}
        </Pagination.Item>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
      }
      items.push(
        <Pagination.Item
          key={totalPages}
          active={totalPages === currentPage}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </Pagination.Item>
      );
    }

    return items;
  };

  // truncate

  const [expandedItems, setExpandedItems] = useState({});
  const truncateText = (text, wordLimit, expandedLimit, id, key) => {
    if (!text) return "";
    const words = text.split(" ");

    if (words.length <= wordLimit || expandedItems[`${id}-${key}`]) {
      if (words.length > wordLimit && expandedItems[`${id}-${key}`]) {
        return (
          <>
            {words.slice(0, wordLimit).join(" ")}
            <br />
            {words.slice(wordLimit, expandedLimit).join(" ")}
          </>
        );
      }
      return text;
    }

    return words.slice(0, wordLimit).join(" ") + "...";
  };

  const toggleExpand = (id, key) => {
    setExpandedItems((prev) => ({
      ...prev,
      [`${id}-${key}`]: !prev[`${id}-${key}`],
    }));
  };

  function getEmbedLink(url) {
    try {
      const urlObj = new URL(url);
      const videoId = urlObj.searchParams.get("v");
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
      return url;
    } catch {
      return url;
    }
  }
  useEffect(() => {
    getEmbedLink();
  }, []);

  return (
    <>
      <div>
        <div className=" mt-4 d-flex justify-content-center gap-2">
          <div className="about_banner_heading_hignlight_code"></div>
          <div className="about_banner_container_heading">Gallery Video</div>
        </div>
        <div>
          <p className="about-banner-content">
            Step into the action with our video gallery. From captivating
            keynote speeches to behind-the-scenes glimpses, our videos bring the
            experience to life. Relive powerful moments, dynamic performances,
            and inspiring stories — all captured in motion. Watch the highlights
            that defined our milestones.
          </p>
        </div>
        <div className="row mt-3 mb-5">
          {loading ? (
            <div className="gallery-loading p-5">
              <span className="loader"></span>
            </div>
          ) : (
            list.map((value, index) => (
              <div className="col-md-3 mt-4" key={index}>
                <div className="video-card-main">
                  <iframe
                    src={getEmbedLink(
                      value.video.replace("/shorts/", "/embed/")
                    )}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                  <div className=" text-start p-3">
                    <h6>
                      <span className="video-card-header-main"></span>
                      {value.title}
                    </h6>
                    <p className="video-card-description">
                      {truncateText(
                        stripHtmlTags(value.description),
                        5,
                        100,
                        value.id,
                        "description"
                      )}
                      {stripHtmlTags(value.description).split(" ").length >
                        5 && (
                        <span
                          className="text-primary mt-1"
                          style={{
                            cursor: "pointer",
                            display: "block",
                          }}
                          onClick={() => toggleExpand(value.id, "description")}
                        >
                          {/* {expandedItems[`${value.id}-description`]
                          ? "Show less"
                          : "Show more"} */}
                        </span>
                      )}
                    </p>
                     <Link to={`/gallery/video/details/${value.id}`}>
                    <button className="gallery-photo-btn">More...</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
          {totalRecords > recordsPerPage && (
        <div className="text-end">
          <div class="pagination mb-4 ">
            <Pagination>
              <Pagination.Prev
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              />
              {renderPaginationItems()}
              <Pagination.Next
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              />
            </Pagination>
          </div>
        </div>
          )}
      </div>
    </>
  );
}

export default VideoSlider;
