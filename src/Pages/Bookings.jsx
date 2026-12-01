import React from 'react'
import PageBanner from '../Component/PageBanner'
import BookingAssistance from '../Component/assistance/BookingAssistance'

const Bookings = () => {
  return (
    <div>
        <PageBanner 
        title="Booking Assistance"
subtitle="Need Help Booking? We're Here for You."
backgroundImage="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1920&q=80"

        />

        <BookingAssistance />
    </div>
  )
}

export default Bookings