import React from 'react'
import Hero from '../components/Hero'
import Products from '../components/Products'
import NewProducts from '../components/NewProducts'
import Services from '../components/Services'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <div>
      <Hero />
      <Products />

      <NewProducts />
      <Services />
      <Newsletter />
    </div>
  )
}

export default Home
