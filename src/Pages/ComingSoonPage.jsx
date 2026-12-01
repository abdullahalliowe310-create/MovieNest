import React from 'react'
import PageBanner from '../Component/PageBanner'
import ComingSoonOOO from '../Component/ComingSoonNow.jsx/ComingSoonOOO'

const ComingSoonPage = () => {
  return (
    <div>
      <PageBanner 
       title="Coming Soon"
subtitle="Get Ready for the Next Big Releases."
backgroundImage="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&q=80"
        />

        {/* Coming Soon */}
        <ComingSoonOOO />
    </div>
  )
}

export default ComingSoonPage