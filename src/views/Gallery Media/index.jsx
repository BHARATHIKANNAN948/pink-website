import React from 'react'
import Gallery_Media_Component from '../../components/Gallery/media';
import Title from '../../shared/Title';
import DefaultLayout from '../../layout/DefaultLayout';

function Gallery_Media() {
  return (
    <>
     <Title title="Gallery-Media | Pink">
        <DefaultLayout>
          <div className="container">
            <Gallery_Media_Component />
          </div>
        </DefaultLayout>
      </Title>
    </>
  )
}

export default Gallery_Media;