import React from 'react'
import PageBanner from '../Component/PageBanner'
import CancellationPolicyo from '../Component/Policy/Cancellationpolicyo'

const Cancellation = () => {
  return (
    <div>
        <PageBanner 
        title="Cancellation Policy"
subtitle="Know Your Rights Before Cancelling."
backgroundImage="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920&q=80"

        />

        <CancellationPolicyo />
        </div>
  )
}

export default Cancellation