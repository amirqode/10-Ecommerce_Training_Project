import Brands from '@/components/Brands'
import Categories from '@/components/category/Categories'
import HappyCustomers from '@/components/happyCustomers/HappyCustomers'
import Hero from '@/components/hero/Hero'
import NewArrivals from '@/components/NewArrivals'
import TopSellings from '@/components/TopSellings'
import React from 'react'

function HomePage() {
  return (
    <main className='overflow-hidden'>
      <Hero />
      <Brands />
      <NewArrivals />
      <TopSellings />
      <Categories />
      <HappyCustomers />
    </main>
  )
}

export default HomePage