import React from "react";
import Title from "../../shared/Title";
import DefaultLayout from "../../layout/DefaultLayout";
import About_Owner from "../../components/About/owner-profile";
import About_Banner from "../../components/About/banner";
import './index.css';

function AboutUs() {
  return (
    <>
      <Title title="AboutUs | Pink">
        <DefaultLayout>
          <div className="container">
         
            <About_Banner />
            <About_Owner />
               {/* <span class="loader"></span> */}
          </div>
        </DefaultLayout>
      </Title>
    </>
  );
}

export default AboutUs;
