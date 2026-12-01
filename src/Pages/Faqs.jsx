import React from 'react'
import PageBanner from '../Component/PageBanner'
import FAQs from '../Component/faqss/FAQs'

const Faqs = () => {
  return (
    <div>
      <PageBanner 
       title="Frequently Asked Questions"
subtitle="Find Answers to Your Questions."
backgroundImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80"
        />
    {/* FAQs */}
    <FAQs />
    </div>
  )
}

export default Faqs