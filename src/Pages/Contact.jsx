import React from 'react'
import PageBanner from '../Component/PageBanner'
import Contactoo from '../Component/ContactUs/Contactoo'

const Contact = () => {
  return (
    <div>
        <PageBanner 
       title="Contact Us"
subtitle="We're Here to Help You."
backgroundImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
        />
        {/* Contact Us */}
        <Contactoo />
    </div>
  )
}

export default Contact