import React from 'react'
import Title from '../../shared/Title'
import DefaultLayout from '../../layout/DefaultLayout'
import Event_List_Component from '../../components/Home/past-events/pastlist'
import UpcomingEvents_Component from '../../components/Home/upcoming-event'

function UpcoimgEventList() {
  return (
    <div>
        <Title title="Upcoming Event | Pink">
            <DefaultLayout>
                <div className="container">
                    <UpcomingEvents_Component />
                </div>
            </DefaultLayout>
        </Title>
    </div>
  )
}

export default UpcoimgEventList;