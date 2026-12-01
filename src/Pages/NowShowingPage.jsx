import React from 'react'
import PageBanner from '../Component/PageBanner'
import NowShowingNow from '../Component/NowShowingOOO/NowShowingNow'

const NowShowingPage = () => {
  return (
    <div>
      <PageBanner 
      title="Now Showing"
subtitle="Explore Movies Playing in Cinemas Now."
backgroundImage="https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=1920&q=80"
        />

      {/* Now Showing */}
      <NowShowingNow />
    </div>
  )
}

export default NowShowingPage