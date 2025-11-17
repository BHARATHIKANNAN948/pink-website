import React from 'react'
import Title from '../../shared/Title';
import DefaultLayout from '../../layout/DefaultLayout';
import ContactUs_Banner from '../../components/ContactUs/banner';
import Contact_GetInTouch from '../../components/ContactUs/get-in-touch';

function ContatcUs() {
  return (
   <>
   <Title title="ContactUs | Pink">
        <DefaultLayout>
          <div className="container">
            <ContactUs_Banner />
            <Contact_GetInTouch />
          </div>
        </DefaultLayout>
      </Title>
   </>
  )
}

export default ContatcUs;