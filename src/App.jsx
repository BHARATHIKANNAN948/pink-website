import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Route, Routes } from "react-router-dom";
import Home from "./views/Home";
import "./assets/css/tabler-icon.css";
import AboutUs from "./views/About Us";
import ContatcUs from "./views/Contact Us";
import PinkCelebrity from "./views/Pink Celebrity";
import PinkAds from "./views/Pink Ads";
import PinkHealthCare from "./views/Pink Healthcare";
import GalleryPhoto from "./views/Gallery Photo";
import GalleryVideo from "./views/Gallery Video";
import Gallery_Media from "./views/Gallery Media";
import Image_Details from "./components/Gallery/photo/detailphoto";
import { ToastContainer } from "react-toastify";
import Media_Details from "./components/Gallery/media/mediadetails";
import Video_Details from "./components/Gallery/video/videodetail";
import EventList from "./views/Event/pastlist";
import UpcoimgEventList from "./views/Event/upcoimglist";
import PastEvent_Details from "./components/Home/past-events/details";
import UpcomingEvent_Details from "./components/Home/upcoming-event/details";
import PageNotFound from "./components/404";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContatcUs />} />
        <Route path="/celebrity-pink" element={<PinkCelebrity />} />
        <Route path="/ads-pink" element={<PinkAds />} />
        <Route path="/healthcare-pink" element={<PinkHealthCare />} />
        <Route path="/gallery/photo" element={<GalleryPhoto />} />
        <Route path="/gallery/photo/details/:id" element={<Image_Details />} />
        <Route path="/gallery/video" element={<GalleryVideo />} />
        <Route path="/gallery/video/details/:id" element={<Video_Details />} />
        <Route path="/gallery/media" element={<Gallery_Media />} />
        <Route path="/gallery/media/details/:id" element={<Media_Details />} />
        <Route path="/past/event/list" element={<EventList />} />
        <Route path="/upcoming/event/list" element={<UpcoimgEventList />} />
        <Route path="/past/event/list/Details/:id" element={<PastEvent_Details />} />
        <Route path="/upcoming/event/list/Details/:id" element={<UpcomingEvent_Details />} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={1500}
        hideProgressBar={true}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
        // theme="colored"
        toastStyle={{
          background: "white",
          color: "black",
          borderRadius: "10px",
          fontSize: "15px",
          padding: "10px",
          textAlign: "left",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
}

export default App;
