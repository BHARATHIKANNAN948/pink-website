let endpoints = {
  IMAGELIST: "user_list/gallerylist",
  VIDEOLIST: "user_list/videolist",
  MEDIALIST: "user_list/medialist",
  IMAGEGET: "user_list/galleryget",
  IMAGEGALLERYGET: "user_list/galleryimagelist",
  MEDIAGALLERYGET: "user_list/getmediaimage",
  PASTEVENTGALLERY: "user_list/pasteventimages",
  UPCOMINGEVENTGALLERY: "user_list/upcomingeventimage",
  MEDIAGET: "user_list/mediaget",
  VIDEOGET: "user_list/videoget/:id",
  CONTACTUS: "contact/create",
  BANNERLIST: "user_list/bannerlist",
  HOMEPASTEVENTLIST: "user_list/pastuserlist",
  HOMEPASTEVENTGET: "user_list/pastdetails",
  HOMEUPCOMINGEVENTLIST: "user_list/upcomingeventlist",
  HOMEUPCOMINGEVENTGET: "user_list/upcomingdetails",
  PREMIUMEVENTLIST: "user_list/premiumeventlist",
};

let API_EP_BOOK = {
  IMAGELIST_API_EP: {
    url: endpoints.IMAGELIST,
    method: "POST",
    authorization: true,
  },
  VIDEOLIST_API_EP: {
    url: endpoints.VIDEOLIST,
    method: "POST",
    authorization: true,
  },
  MEDIALIST_API_EP: {
    url: endpoints.MEDIALIST,
    method: "POST",
    authorization: true,
  },
  IMAGEGET_API_EP: {
    url: endpoints.IMAGEGET,
    method: "POST",
    authorization: true,
  },
  IMAGEGALLERYGET_API_EP: {
    url: endpoints.IMAGEGALLERYGET,
    method: "POST",
    authorization: true,
  },
  MEDIAGALLERYGET_API_EP: {
    url: endpoints.MEDIAGALLERYGET,
    method: "POST",
    authorization: true,
  },
  PASTEVENTGALLERY_API_EP: {
    url: endpoints.PASTEVENTGALLERY,
    method: "POST",
    authorization: true,
  },
  UPCOMINGEVENTGALLERY_API_EP: {
    url: endpoints.UPCOMINGEVENTGALLERY,
    method: "POST",
    authorization: true,
  },
  CONTACTUS_API_EP: {
    url: endpoints.CONTACTUS,
    method: "POST",
    authorization: true,
  },
  MEDIAGET_API_EP: {
    url: endpoints.MEDIAGET,
    method: "POST",
    authorization: true,
  },
  VIDEOGET_API_EP: {
    url: endpoints.VIDEOGET,
    method: "GET",
    authorization: true,
  },
  BANNERLIST_API_EP: {
    url: endpoints.BANNERLIST,
    method: "POST",
    authorization: true,
  },
  HOMEPASTEVENTLIST_API_EP: {
    url: endpoints.HOMEPASTEVENTLIST,
    method: "POST",
    authorization: true,
  },
  HOMEPASTEVENTGET_API_EP: {
    url: endpoints.HOMEPASTEVENTGET,
    method: "POST",
    authorization: true,
  },
    HOMEUPCOMINGVENTLIST_API_EP: {
    url: endpoints.HOMEUPCOMINGEVENTLIST,
    method: "POST",
    authorization: true,
  },
  HOMEUPCOMINGVENTGET_API_EP: {
    url: endpoints.HOMEUPCOMINGEVENTGET,
    method: "POST",
    authorization: true,
  },
  PREMIUMEVENTLIST_API_EP: {
    url: endpoints.PREMIUMEVENTLIST,
    method: "POST",
    authorization: true,
  },
};
export default API_EP_BOOK;
