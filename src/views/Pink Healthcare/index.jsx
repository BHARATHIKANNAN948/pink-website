import React from 'react'
import DefaultLayout from '../../layout/DefaultLayout'
import Title from '../../shared/Title'
import Pinl_HealthCare from '../../components/Healthcare/banner'

function PinkHealthCare() {
  return (
     <Title title="Healthcare | Pink">
        <DefaultLayout>
          <div className="container">
            <Pinl_HealthCare />
          </div>
        </DefaultLayout>
      </Title>
  )
}

export default PinkHealthCare;