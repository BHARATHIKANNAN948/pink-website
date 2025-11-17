import React, { useEffect, useState } from "react";
import { Pagination } from "react-bootstrap";
import LoginAPI from "../../../api/service";
import { baseURL } from "../../../api/api";
import { Link } from "react-router-dom";

function Event_List_Component() {
  const [list, setMediaList] = useState([]);
  const [id, setGetId] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const recordsPerPage = 9;
  const [loading, setLoading] = useState("");
  function stripHtmlTags(str) {
    if (!str) return "";
    return str.replace(/<[^>]*>/g, "");
  }

  const GalleryImageList = async (page) => {
    setLoading(true);
    try {
      const responseData = await LoginAPI.pastEventList({
        pageIndex: page - 1,
        dataLength: recordsPerPage,
      });
      if (responseData.apiStatus.code === "200") {
        setMediaList(responseData.responseData.EventData);
        setGetId(responseData.responseData.EventData.id);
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
    GalleryImageList(currentPage);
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
      <div className="d-flex justify-content-center gap-2 mt-4">
        <div className="about_banner_heading_hignlight_code"></div>
        <div className="about_banner_container_heading">
          Our Past Events – Memorable Moments & Milestones
        </div>
      </div>
      <div>
        <p className="about-banner-content">
          Our journey is defined by the unforgettable events we’ve hosted over
          the years. From impactful conferences and vibrant cultural fests to
          intimate community gatherings, each past event reflects our commitment
          to excellence, creativity, and connection.{" "}
        </p>
      </div>
      <div class="row mb-5">
        {loading ? (
          <div className="gallery-loading">
            <span className="loader"></span>
          </div>
        ) : (
          list.map((value, index) => (
            <div class="col-md-4 col-xs-12 mt-5">
              <div class="card event-list-card">
                <img
                  class="event-list-card-img-top"
                  src={value.path ? `${baseURL}${value.path}` : "Empty-Image"}
                  alt="Card image cap"
                />
                <div class="card-body">
                  <div className="text-start mb-2">
                    <span className="event-list-title-code"></span>
                    <span class="event-list-card-title">
                      {truncateText(
                        stripHtmlTags(value.title),
                        5,
                        100,
                        "title"
                      )}
                    </span>
                  </div>
                  <p class="event-list-card-text  text-start">
                    {truncateText(
                      stripHtmlTags(value.description),
                      10,
                      100,
                      value.id,
                      "description"
                    )}
                  </p>
                  <Link to={`/past/event/list/Details/${value.id}`}>
                    <button class="btn event-list-card-btn btn-lg btn-block">
                      Read More...
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
        {totalRecords > recordsPerPage && (
          <div className="d-flex justify-content-end mt-3">
            <div className="store-pagination">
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

export default Event_List_Component;
