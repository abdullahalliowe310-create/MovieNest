import React from 'react'
import PageBanner from '../Component/PageBanner'
import OurServices from '../Component/Services/OurServices'

const Services = () => {
  return (
    <div>
         <PageBanner 
       title="Our Services"
subtitle="Everything You Need for the Perfect Movie Experience."
backgroundImage="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&q=80"
        />
        <OurServices />
    </div>
  )
}

export default Services