import API_EP_BOOK from "./endpoints";
import API from "./api";

const ImageList = API_EP_BOOK.IMAGELIST_API_EP;
const VideoList = API_EP_BOOK.VIDEOLIST_API_EP;
const MediaList = API_EP_BOOK.MEDIALIST_API_EP;
const ImageGet = API_EP_BOOK.IMAGEGET_API_EP;
const ImageGalleryGet = API_EP_BOOK.IMAGEGALLERYGET_API_EP;
const MediaGalleryGet = API_EP_BOOK.MEDIAGALLERYGET_API_EP;
const PastEventGallery = API_EP_BOOK.PASTEVENTGALLERY_API_EP;
const UpcomingEventGallery = API_EP_BOOK.UPCOMINGEVENTGALLERY_API_EP;
const ContactUs = API_EP_BOOK.CONTACTUS_API_EP;
const MediaGet = API_EP_BOOK.MEDIAGET_API_EP;
const VideoGet = API_EP_BOOK.VIDEOGET_API_EP;
const BannerList = API_EP_BOOK.BANNERLIST_API_EP;
const PastEventList = API_EP_BOOK.HOMEPASTEVENTLIST_API_EP;
const PastEventGet = API_EP_BOOK.HOMEPASTEVENTGET_API_EP;
const UpcomingEventList = API_EP_BOOK.HOMEUPCOMINGVENTLIST_API_EP;
const UpcomingEventGet = API_EP_BOOK.HOMEUPCOMINGVENTGET_API_EP;
const PremiumEventList = API_EP_BOOK.PREMIUMEVENTLIST_API_EP;

const LoginAPI = {
  imageList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(ImageList, requestAPIData);
    return getResponse;
  },

  videoList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(VideoList, requestAPIData);
    return getResponse;
  },

  mediaList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(MediaList, requestAPIData);
    return getResponse;
  },

  imageGet: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(ImageGet, requestAPIData);
    return getResponse;
  },
  imageGalleryGet: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(ImageGalleryGet, requestAPIData);
    return getResponse;
  },
  mediaGalleryGet: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(MediaGalleryGet, requestAPIData);
    return getResponse;
  },
  pastEventGallery: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(PastEventGallery, requestAPIData);
    return getResponse;
  },
  upcomingEventGallery: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(UpcomingEventGallery, requestAPIData);
    return getResponse;
  },

  contactUs: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(ContactUs, requestAPIData);
    return getResponse;
  },

  mediaGet: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(MediaGet, requestAPIData);
    return getResponse;
  },
  videoGet: function (id) {
    const url = VideoGet.url.replace(":id", id);
    const requestAPIData = {
      url: url,
      method: VideoGet.method,
      authorization: VideoGet.authorization,
    };
    return API(requestAPIData);
  },
  bannerList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(BannerList, requestAPIData);
    return getResponse;
  },
  pastEventList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(PastEventList, requestAPIData);
    return getResponse;
  },
  pastEventGet: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(PastEventGet, requestAPIData);
    return getResponse;
  },
  upcomingEventList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(UpcomingEventList, requestAPIData);
    return getResponse;
  },
  upcomingEventGet: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(UpcomingEventGet, requestAPIData);
    return getResponse;
  },
  premiumEventList: function (apiData) {
    const requestAPIData = {
      bodyData: apiData,
    };
    const getResponse = API(PremiumEventList, requestAPIData);
    return getResponse;
  },
};

export default LoginAPI;
