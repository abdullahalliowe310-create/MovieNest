import React from 'react'
import PageBanner from '../Component/PageBanner'
import FoodAndDrink from '../Component/drink/FoodAndDrink'

const Food = () => {
  return (
    <div>
        <PageBanner 
        title="Food & Drinks"
subtitle="Enjoy Every Bite, Sip, and Scene."
backgroundImage="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=1920&q=80"
        />


        {/* Food And Drinks */}
        <FoodAndDrink />
    </div>
  )
}

export default Food