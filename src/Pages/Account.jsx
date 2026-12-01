import React from 'react'
import PageBanner from '../Component/PageBanner'
import MyAccount from '../Component/account/MyAccount'

const Account = () => {
  return (
    <div>
        <PageBanner 
        title="My Account"
    subtitle="Manage Your Profile and Movie Experience."
    backgroundImage="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920&q=80"
        />


        {/* My Account */}
        <MyAccount />
    </div>
  )
}

export default Account