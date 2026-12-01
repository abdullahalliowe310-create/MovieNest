import React from 'react'
import PageBanner from '../Component/PageBanner'
import HelpCentero from '../Component/center/HelpCentero'

const HelpCenter = () => {
  return (
    <div>
        <PageBanner 
      title="Help Center"
subtitle="We're Here to Make Your Experience Better."
backgroundImage="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80"

        />

        <HelpCentero />
    </div>
  )
}

export default HelpCenter