import React, { useEffect, useState } from "react";
import Title from "../../../shared/Title";
import DefaultLayout from "../../../layout/DefaultLayout";
import Image_01 from "../../../assets/img/banner-img.jpg";
import Image_02 from "../../../assets/img/bannerImage2.avif";
import Image_03 from "../../../assets/img/bannerImage3.jpeg";
import Image_04 from "../../../assets/img/bannernew1.jpg";
import No_Image from "../../../assets/img/noimage.jpeg";
import "./index.css";
import { baseURL } from "../../../api/api";
import LoginAPI from "../../../api/service";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { Pagination } from "react-bootstrap";

function Image_Details() {
  const { id } = useParams();
  const [setid, setGetId] = useState();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [multipleimg, setMulImage] = useState([]);
  const [loading, setLoading] = useState(false);
  const [GalleryLoading, setGalleryLoading] = useState(false);
  const [list, setMediaList] = useState([]);
  const [gallerylist, setGalleryList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const recordsPerPage = 8;

  const GalleryImage = async (page) => {
    setGalleryLoading(true);
    try {
      const response = await LoginAPI.imageGalleryGet({
        id: id,
        pageIndex: page - 1,
        dataLength: recordsPerPage,
      });
      if (response.apiStatus.code === 200) {
        setGalleryList(response.responseData.GalleryImageList);
        const totalRecords = response.responseData.totalRecordCount;
        setTotalRecords(totalRecords);
      }
    } catch {
    } finally {
      setGalleryLoading(false);
    }
  };
  useEffect(() => {
    GalleryImage(currentPage);
  }, [currentPage]);

  const ImageGetApi = async (page) => {
    setLoading(true);
    try {
      const response = await LoginAPI.imageGet({
        id: id,
        pageIndex: page - 1,
        dataLength: recordsPerPage,
      });

      if (response.apiStatus.code === "200") {
        const data = response.responseData.ContentView;
        const GalleryData = response.responseData.galleryImages;

        const FullImagePath = `${baseURL}${data.mainImage.path}${data.mainImage.altered_file_name}`;
        // const galleryImagePaths = GalleryData.map(
        //   (img) => `${baseURL}${img.path}${img.altered_file_name}`
        // );
        setGetId(data.id);
        setTitle(data.title);
        setDescription(data.description);
        setImage(FullImagePath);
        // setMulImage(galleryImagePaths);

        setMediaList(response.responseData.listData || []);
        GalleryImage(currentPage);
        // const totalRecords = response.responseData.totalRecordCount;
        // setTotalRecords(totalRecords);
      } else {
        //  toast.error(response.apiStatus.message);
      }
    } catch {
      //  toast.error("An error occurred while fetching the list.");
    } finally {
      setLoading(false);
    }
  };
  // useEffect(() => {
  //   ImageGetApi();
  // }, []);
  useEffect(() => {
    if (id) {
      // setCurrentPage(1);
      ImageGetApi(currentPage);
    }
  }, [id]);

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

  // Pagination Method end

  // truncate

  const [expandedItems, setExpandedItems] = useState({});
  const truncateText = (text, charLimit, expandedCharLimit, id, key) => {
    if (!text) return "";

    const isExpanded = expandedItems[`${id}-${key}`];

    if (text.length <= charLimit || isExpanded) {
      return (
        <>
          {text.slice(0, expandedCharLimit)}
          {text.length > expandedCharLimit ? "..." : ""}
        </>
      );
    }

    return text.slice(0, charLimit) + "...";
  };

  const toggleExpand = (id, key) => {
    setExpandedItems((prev) => ({
      ...prev,
      [`${id}-${key}`]: !prev[`${id}-${key}`],
    }));
  };

  function stripHtmlTags(str) {
    if (!str) return "";
    const stripped = str.replace(/<[^>]*>/g, "");
    const txt = document.createElement("textarea");
    txt.innerHTML = stripped;
    return txt.value;
  }

  const [selectedImage, setSelectedImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const handleImageClick = (imgUrl, index) => {
    setSelectedImage(imgUrl);
    setSelectedImageIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  const handleNext = () => {
    const nextIndex = (selectedImageIndex + 1) % gallerylist.length;
    setSelectedImageIndex(nextIndex);
    setSelectedImage(`${baseURL}${gallerylist[nextIndex].path}`);
  };

  const handlePrevious = () => {
    const prevIndex =
      (selectedImageIndex - 1 + gallerylist.length) % gallerylist.length;
    setSelectedImageIndex(prevIndex);
    setSelectedImage(`${baseURL}${gallerylist[prevIndex].path}`);
  };

  return (
    <>
      <Title title="Gallery-Photo-Details | Pink">
        <DefaultLayout>
          <div className="container">
            <div className="text-start mt-3">
              <h5>
                <Link to={"/gallery/photo"} className="details-reclick-home">
                  <i className="ti ti-home	"></i> Gallery Photo{" "}
                </Link>{" "}
                /{" "}
                <span className="details-active-reclick">
                  Gallery Photo Details
                </span>
              </h5>
            </div>
            <div className="d-flex justify-content-center gap-2 mt-4">
              <div className="about_banner_heading_hignlight_code"></div>
              <div className="about_banner_container_heading">
                Gallery Photo Details
              </div>
            </div>
            <div>
              <p className="about-banner-content">
                Discover memorable moments from our journey. From star-studded
                events to grand ceremonies, our gallery captures it all.
                Celebrity appearances, awards, and conferences, each photo tells
                a story of success. Experience the highlights with us.{" "}
              </p>
            </div>
            {loading ? (
              <div className="gallery-loading p-5 mt-5 mb-5">
                <span className="loader"></span>
              </div>
            ) : (
              <div className="row mb-5 mt-5">
                <div className="col-md-8">
                  {gallerylist.length > 0 && (
                  <div className="gallery-img-detail-multi p-3 mb-4">
                    <div className="text-start">
                      <span className="home_celebrity_highlight-detail"></span>
                      <span className="home_celebrity_header_00">
                        Gallery Photos
                      </span>
                    </div>
                    {GalleryLoading ? (
                      <div className="gallery-loading p-5 mt-5 mb-5">
                        <span className="loader"></span>
                      </div>
                    ) : (
                        <div className="row">
                          {gallerylist.map((img, index) => (
                            <div className="col-md-3 mt-4" key={index}>
                              <div
                                className="card border-0 rounded-0"
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                  handleImageClick(
                                    `${baseURL}${img.path}`,
                                    index
                                  )
                                }
                              >
                                <img
                                  src={`${baseURL}${img.path}`}
                                  alt={`Gallery ${index}`}
                                  className="rounded-0"
                                />
                              </div>
                            </div>
                          ))}
                          {totalRecords > recordsPerPage && (
                            <div className="d-flex justify-content-end mt-3">
                              <div className="store-pagination">
                                <Pagination>
                                  <Pagination.Prev
                                    onClick={() =>
                                      handlePageChange(currentPage - 1)
                                    }
                                    disabled={currentPage === 1}
                                  />
                                  {renderPaginationItems()}
                                  <Pagination.Next
                                    onClick={() =>
                                      handlePageChange(currentPage + 1)
                                    }
                                    disabled={currentPage === totalPages}
                                  />
                                </Pagination>
                              </div>
                            </div>
                          )}
                        </div>
                    )}
                  </div>
                  )}
                  <div className="card border-0 rounded-0">
                    <img
                      src={image ? image : No_Image}
                      onError={(e) => {
                        e.target.src = No_Image;
                      }}
                      alt=""
                      className="rounded-0"
                    />
                  </div>
                  <div className="mt-4 text-start">
                    <span className="home_celebrity_highlight-detail"></span>
                    <span className="home_celebrity_header_00">{title}</span>
                  </div>
                  <div className="gallery-photo-get-detail-para mt-2">
                    <p dangerouslySetInnerHTML={{ __html: description }}></p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div>
                    <div className="text-start">
                      <div className="gallery-img-detail-multi p-3">
                        <div className="text-start">
                          <span className="home_celebrity_highlight-detail"></span>
                          <span className="home_celebrity_header_00">
                            Another Gallery Photos
                          </span>
                        </div>
                        <div className="row">
                          {list.slice(0, 8).map((value, index) => (
                            <div className="col-md-6 mt-4" key={index}>
                              <div class="card">
                                <img
                                  src={
                                    value.imgData?.path
                                      ? `${baseURL}${value.imgData.path}${value.imgData.altered_file_name}`
                                      : "bk"
                                  }
                                  class="card-img-top"
                                  alt="..."
                                  height="150px"
                                />
                                <div class="card-body">
                                  <h6 class="detail-photo-card-title">
                                    {truncateText(
                                      value.title,
                                      20,
                                      100,
                                      value.id,
                                      "title"
                                    )}
                                  </h6>
                                  <p class="detail-photo-card-text">
                                    {truncateText(
                                      stripHtmlTags(value.description),
                                      30,
                                      500,
                                      value.id,
                                      "description"
                                    )}

                                    {/* {stripHtmlTags(value.description).length >
                                      30 && (
                                      <span
                                        className="text-primary mt-1"
                                        style={{
                                          cursor: "pointer",
                                          display: "block",
                                        }}
                                        onClick={() =>
                                          toggleExpand(value.id, "description")
                                        }
                                      >
                                        {expandedItems[
                                          `${value.id}-description`
                                        ]
                                          ? "Show less"
                                          : "Show more"}
                                      </span>
                                    )} */}
                                  </p>
                                  <Link
                                    to={`/gallery/photo/details/${value.id}`}
                                  >
                                    <button className="gallery-photo-btn" onClick={()=>setCurrentPage(1)}>
                                      More...
                                    </button>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {showModal && (
                      <div
                        className="modal show fade"
                        style={{
                          display: "block",
                          backgroundColor: "rgba(0, 0, 0, 0.7)",
                        }}
                        tabIndex="-1"
                        onClick={handleCloseModal}
                      >
                        <div
                          className="modal-dialog modal-dialog-centered modal-lg"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="modal-content">
                            <div className="modal-header border-0">
                              <h4 className="modal-title">
                                {" "}
                                View Gallery Image
                              </h4>
                              <button
                                type="button"
                                className="btn-close"
                                onClick={handleCloseModal}
                              ></button>
                            </div>
                            <div className="modal-body text-center">
                              <div className="d-flex justify-content-between align-items-center">
                                <button
                                  className="btn gallery-pic-popup-btn"
                                  onClick={handlePrevious}
                                >
                                  <i className="ti ti-chevron-left"></i>
                                </button>

                                <div className="card border-0 rounded-0">
                                  <img
                                    src={selectedImage}
                                    alt="Preview"
                                    className="img-fluid mx-3 gallery-pic-zoom-in-out"
                                    style={{
                                      maxHeight: "500px",
                                      objectFit: "contain",
                                    }}
                                  />
                                </div>

                                <button
                                  className="btn gallery-pic-popup-btn"
                                  onClick={handleNext}
                                >
                                  <i className="ti ti-chevron-right"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </DefaultLayout>
      </Title>
    </>
  );
}

export default Image_Details;
