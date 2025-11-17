import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import { Pagination } from "react-bootstrap";
import LoginAPI from "../../../api/service";
import { baseURL } from "../../../api/api";
import { Link } from "react-router-dom";

function Gallery_Media_Component() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [list, setMediaList] = useState([]);
  const [id, setGetId] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const recordsPerPage = 12;
  const [loading, setLoading] = useState("");
  function stripHtmlTags(str) {
    if (!str) return "";
    return str.replace(/<[^>]*>/g, "");
  }

  const MediaList = async (page) => {
    setLoading(true);
    try {
      const responseData = await LoginAPI.mediaList({
        pageIndex: page - 1,
        dataLength: recordsPerPage,
      });
      if (responseData.apiStatus.code === "200") {
        setMediaList(responseData.responseData.MediaList);
        setGetId(responseData.responseData.MediaList.id);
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
    MediaList(currentPage);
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
  return (
    <>
      <div>
        <div className="d-flex justify-content-center gap-2 mt-4">
          <div className="about_banner_heading_hignlight_code"></div>
          <div className="about_banner_container_heading">Gallery Media</div>
        </div>
        <p className="about-banner-content">
          Browse through highlights from our prestigious events, celebrity
          appearances, award ceremonies, and conferences that showcase our
          journey of excellence.
        </p>
      </div>
      <div className="row mt-3 mb-5">
        {loading ? (
          <div className="gallery-loading p-5">
            <span className="loader"></span>
          </div>
        ) : (
          list.map((value, index) => (
            <div className="col-md-3 mt-5">
              <div
                class="gallery-media-card"
                style={{
                  backgroundImage: `url(${baseURL}${value.imgData.path}${value.imgData.altered_file_name})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  backgroundColor: "#000",
                }}
              >
                <div class="gallery-media-card-details">
                  <p class="gallery-media-card-text-title"> {value.title}</p>
                  <p class="gallery-media-card-text-body">
                    {truncateText(
                      stripHtmlTags(value.description),
                      5,
                      100,
                      value.id,
                      "description"
                    )}
                    {stripHtmlTags(value.description).split(" ").length > 5 && (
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
                </div>
                <Link to={`/gallery/media/details/${value.id}`}>
                  <button class="gallery-media-card-button">More...</button>
                </Link>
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
    </>
  );
}

export default Gallery_Media_Component;
