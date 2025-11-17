import React from 'react'
import Celebrity_Banner from '../../components/celebrity/banner'
import Title from '../../shared/Title'
import DefaultLayout from '../../layout/DefaultLayout'
import Celebrity_Card from '../../components/celebrity/card'

function PinkCelebrity() {
  return (
   <>
   <Title title="Celebrity | Pink">
        <DefaultLayout>
          <div className="container">
           <Celebrity_Banner />
           <Celebrity_Card />
          </div>
        </DefaultLayout>
      </Title>
   </>
  )
}

export default PinkCelebrity