import React from 'react'
import Title from '../../shared/Title'
import DefaultLayout from '../../layout/DefaultLayout'
import VideoGallery from '../../components/Gallery/video'

function GalleryVideo() {
  return (
    <>
      <Title title="Gallery-Video | Pink">
        <DefaultLayout>
          <div className="container">
            <VideoGallery/>
          </div>
        </DefaultLayout>
      </Title>
    </>
  )
}

export default GalleryVideo