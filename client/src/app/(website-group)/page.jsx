import CategorySection from '@/components/website/CategorySection'
import FeaturedProducts from '@/components/website/FeaturedProducts'
import HeroSection from '@/components/website/HeroSection'
import PromoBanner from '@/components/website/PromoBanner'
import WhyChooseUs from '@/components/website/WhyChooseUs'
import React from 'react'

const page = () => {
  return (
    <main>
      <HeroSection/>
      <CategorySection/>
      <FeaturedProducts/>
      <PromoBanner/>
      <WhyChooseUs/>
    </main>
  )
}

export default page
