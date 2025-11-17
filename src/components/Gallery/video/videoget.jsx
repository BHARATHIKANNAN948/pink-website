
import React, { useState } from "react";
import './index.css';
const videos = [
  {
    videoUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/video1.mp4",
    thumbUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/thumb1.jpg",
  },
  {
    videoUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/video2.mp4",
    thumbUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/thumb2.jpg",
  },
  {
    videoUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/video3.mp4",
    thumbUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/thumb3.jpg",
  },
  {
    videoUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/video4.mp4",
    thumbUrl:
      "https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Video%20Slider/thumb4.jpg",
  },
];

const VideoSlider = () => {
  const [currentVideo, setCurrentVideo] = useState(videos[0].videoUrl);

  return (
    <>
      <div>
          <div className=" mt-4 d-flex justify-content-center gap-2">
      <div className="about_banner_heading_hignlight_code"></div>
      <div className="about_banner_container_heading">Gallery Video</div>
    </div>
    <div>
      <p className="about-banner-content">
        Step into the action with our video gallery.  
        From captivating keynote speeches to behind-the-scenes glimpses,  
        our videos bring the experience to life.  
        Relive powerful moments, dynamic performances, and inspiring stories —  
        all captured in motion.  
        Watch the highlights that defined our milestones.
      </p>
    </div>
    </div>
      <section className="galleryvdo-slider mb-4">
        <video key={currentVideo} id="slider" autoPlay muted loop>
          <source src={currentVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <ul className="navigation">
          {videos.map(({ videoUrl, thumbUrl }, index) => (
            <li key={index} onClick={() => setCurrentVideo(videoUrl)}>
              <img className="video-mainimage p-1" src={thumbUrl} alt={`thumbnail-${index + 1}`} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default VideoSlider;

