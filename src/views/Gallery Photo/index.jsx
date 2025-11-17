import React from 'react'
import Title from '../../shared/Title'
import DefaultLayout from '../../layout/DefaultLayout'
import PhotoGallery from '../../components/Gallery/photo'
import PhotoGallery_component from '../../components/Gallery/photo/card'

function GalleryPhoto() {
  return (
    <>
      <Title title="Gallery-Photo | Pink">
        <DefaultLayout>
          <div className="container">
            {/* <PhotoGallery/> */}
            <PhotoGallery_component />
          </div>
        </DefaultLayout>
      </Title>
    </>
  )
}

export default GalleryPhoto