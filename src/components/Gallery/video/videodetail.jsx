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

function Video_Details() {
  const { id } = useParams();
  const [setid, setGetId] = useState();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState("");
  const [image, setImage] = useState("");
  const [multipleimg, setMulImage] = useState([]);
  const [loading, setLoading] = useState(false);
  const [list, setMediaList] = useState([]);

  const ImageGetApi = async (id) => {
    setLoading(true);
    try {
      const response = await LoginAPI.videoGet(id);

      if (response.apiStatus.code === "200") {
        const data = response.responseData.ContentView;

        // const FullImagePath = `${baseURL}${data.mainImage.path}${data.mainImage.altered_file_name}`;
        // const galleryImagePaths = data.gallaryImages.map(
        //   (img) => `${baseURL}${img.path}${img.altered_file_name}`
        // );
        setGetId(data.id);
        setTitle(data.title);
        setDescription(data.description);
        setVideo(data.video);
        // setImage(FullImagePath);
        // setMulImage(galleryImagePaths);

        setMediaList(response.responseData.listData || []);
      } else {
        //  toast.error(response.apiStatus.message);
      }
    } catch {
      //  toast.error("An error occurred while fetching the list.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (id && id !== "undefined" && id !== "") {
      ImageGetApi(id);
    }
  }, [id]);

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

  const handleImageSwap = (index) => {
    const selectedImage = multipleimg[index];

    const updatedGallery = [...multipleimg];
    updatedGallery[index] = image;

    setImage(selectedImage);
    setMulImage(updatedGallery);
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
      <Title title="Gallery-Video-Details | Pink">
        <DefaultLayout>
          <div className="container">
            <div className="text-start mt-3">
              <h5>
                <Link to={"/gallery/video"} className="details-reclick-home">
                  <i className="ti ti-home	"></i> Gallery Video{" "}
                </Link>{" "}
                /{" "}
                <span className="details-active-reclick">
                  Gallery Video Details
                </span>
              </h5>
            </div>
            <div className="d-flex justify-content-center gap-2 mt-4">
              <div className="about_banner_heading_hignlight_code"></div>
              <div className="about_banner_container_heading">
                Gallery Video Details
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
                <div className="col-md-12 col-lg-8 col-xl-8">
                  <div className="card border-0 rounded-0">
                    <iframe
                      src={getEmbedLink(video.replace("/shorts/", "/embed/"))}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      height="500px"
                    ></iframe>
                  </div>
                  <div className="mt-4 text-start">
                    <span className="home_celebrity_highlight-detail"></span>
                    <span className="home_celebrity_header_00">{title}</span>
                  </div>
                  <div className="gallery-photo-get-detail-para mt-2">
                    <p dangerouslySetInnerHTML={{ __html: description }}></p>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4">
                  {/* <div className="gallery-img-detail-multi p-3">
                    <div className="text-start">
                      <span className="home_celebrity_highlight-detail"></span>
                      <span className="home_celebrity_header_00">
                        Gallery Photos
                      </span>
                    </div>
                    <div className="row">
                      {multipleimg.map((img, index) => (
                        <div className="col-md-6 mt-4" key={index}>
                          <div
                            className="card border-0 rounded-0"
                            onClick={() => handleImageSwap(index)}
                          >
                            <img
                              src={img}
                              alt={`Gallery ${index}`}
                              className="rounded-0"
                              height="140px"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div> */}
                  <div>
                    <div className="text-start">
                      <div className="gallery-img-detail-multi p-3">
                        <div className="text-start">
                          <span className="home_celebrity_highlight-detail"></span>
                          <span className="home_celebrity_header_00">
                            Another Videos
                          </span>
                        </div>
                        <div className="row">
                          {list.slice(0, 6).map((value, index) => (
                            <div
                              className="col-md-12 col-lg-6 col-xl-6 mt-4"
                              key={index}
                            >
                              <div class="card rounded-0">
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
                                <div class="card-body">
                                  <h6 class="detail-photo-card-title">
                                    {truncateText(
                                      value.title,
                                      20,
                                      100,
                                      value.id,
                                      "description"
                                    )}
                                  </h6>
                                  <p class="detail-photo-card-text">
                                    {truncateText(
                                      stripHtmlTags(value.description),
                                      30,
                                      100,
                                      value.id,
                                      "description"
                                    )}
                                    {/* {stripHtmlTags(value.description).split(" ")
                                      .length > 5 && (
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
                                        {expandedItems[`${value.id}-description`]
                          ? "Show less"
                          : "Show more"}
                                      </span>
                                    )} */}
                                  </p>
                                  <Link
                                    to={`/gallery/video/details/${value.id}`}
                                  >
                                    <button className="gallery-photo-btn">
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

export default Video_Details;
