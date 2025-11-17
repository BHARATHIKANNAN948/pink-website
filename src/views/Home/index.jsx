import React from 'react'
import Title from '../../shared/Title'
import DefaultLayout from '../../layout/DefaultLayout'
import Home_Banner from '../../components/Home/banner'
import Home_about from '../../components/Home/about'
import Home_Celebrity from '../../components/Home/celebrity'
import Home_Client from '../../components/Home/client'
import Home_Testimonial from '../../components/Home/testimonirals'
import Footer from '../../shared/Footer'
import Event_Component from '../../components/Home/past-events'

function Home() {
  return (
    <div>
        <Title title="Home | Pink">
            <DefaultLayout>
            <Home_Banner />
            <Home_about/>
            <Home_Celebrity />
            {/* <Home_Client /> */}
            <Event_Component />
            <Home_Testimonial />
            </DefaultLayout>
        </Title>
    </div>
  )
}

export default Home;