import React from 'react'
import Title from '../../shared/Title'
import DefaultLayout from '../../layout/DefaultLayout'
import Event_List_Component from '../../components/Home/past-events/pastlist'

function EventList() {
  return (
    <div>
        <Title title="Past Event | Pink">
            <DefaultLayout>
                <div className="container">
                    <Event_List_Component />
                </div>
            </DefaultLayout>
        </Title>
    </div>
  )
}

export default EventList;