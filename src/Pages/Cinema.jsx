import React from 'react'
import PageBanner from '../Component/PageBanner'
import CinemaShow from '../Component/cinemass/Cinemashow'

const Cinema = () => {
  return (
    <div>
        <PageBanner 
        title="Explore Our Cinemas"
subtitle="Find the Perfect Cinema for Your Next Movie."
backgroundImage="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920&q=80"

       />

       {/* Cinema */}
       <CinemaShow />
    </div>
  )
}

export default Cinema