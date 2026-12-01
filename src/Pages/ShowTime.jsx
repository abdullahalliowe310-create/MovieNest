import React from 'react'
import PageBanner from '../Component/PageBanner'
import NowShowingShow from '../Component/Showtime/NowShowingShow'
import CominSoonShow from '../Component/Showtime/CominSoonShow'
import ChooseYourShowtime from '../Component/Showtime/ChooseYourShowtime'
import ShowtimeCTA from '../Component/Showtime/ShowtimeCTA'

const ShowTime = () => {
  return (
    <div>
        <PageBanner 
        title="Now Showing"
subtitle="Find Your Next Favorite Movie."
backgroundImage="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&q=80"
        />


        {/* Now Showing */}
        <NowShowingShow />

        {/* Coming Soon */}
        <CominSoonShow />

        {/* Choose Your Showtime */}
        <ChooseYourShowtime />

        {/* Show time */}
        <ShowtimeCTA />
    </div>
  )
}

export default ShowTime