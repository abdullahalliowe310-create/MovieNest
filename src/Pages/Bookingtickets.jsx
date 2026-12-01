import React from 'react'
import PageBanner from '../Component/PageBanner'
import MyBookings from '../Component/my/MyBookings'

const Bookingtickets = () => {
  return (
    <div>
        <PageBanner 
        title="Booking Tickets"
subtitle="Book Your Seats, Enjoy the Show."
backgroundImage="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&q=80"
        />

        <MyBookings />
    </div>
  )
}

export default Bookingtickets