import React from 'react'
import Title from '../../shared/Title';
import DefaultLayout from '../../layout/DefaultLayout';
import Ads_banner from '../../components/Ads/banner';

function PinkAds() {
  return (
    <>
     <Title title="Ads | Pink">
        <DefaultLayout>
          <div className="container">
            <Ads_banner />
          </div>
        </DefaultLayout>
      </Title>
    </>
  )
}

export default PinkAds;