import "./index.css";
import Celebrity_Card_Image from "../../../assets/img/l-1.jpg";
import Celebrity_Card_Image2 from "../../../assets/img/thiruvalluvar.jpg";
import Celebrity_Card_Image3 from "../../../assets/img/Editionaward.jpg";
import Celebrity_Card_Image4 from "../../../assets/img/conferance.jpg";
import React, { useEffect, useState } from "react";
import { Pagination } from "react-bootstrap";
import LoginAPI from "../../../api/service";
import { baseURL } from "../../../api/api";
import { Link } from "react-router-dom";

function Celebrity_Card() {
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
      const responseData = await LoginAPI.premiumEventList({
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
    {list.length > 0 && (
      <div>
        <div className="text-start">
          <span className="home_about_highlight"></span>
          <span className="home_about_heading">
            Premium Events that Inspire Global Recognition:{" "}
          </span>
        </div>
        <div class="container">
          <div class="row">
            {loading ? (
              <div className="gallery-loading">
                <span className="loader"></span>
              </div>
            ) : (
              list.map((value, index) => (
                <div class="col-md-6 col-sm-6 col-lg-3" key={index}>
                  <div class="box-wrapper">
                    <figure class="shape-box shape-box_half">
                      <img
                        src={
                          value.path ? `${baseURL}${value.path}` : "Empty-Image"
                        }
                        alt="premium-event-img"
                        className="rounded-0"
                      />
                      <div class="brk-abs-overlay z-index-0 bg-black opacity-60"></div>
                      <figcaption>
                        <div class="show-cont">
                          <h3 class="card-no">{String((currentPage - 1) * recordsPerPage + index + 1).padStart(2, '0')}</h3>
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
              ))
            )}
          </div>
        </div>
      </div>
    )}
    </>
  );
}

export default Celebrity_Card;
