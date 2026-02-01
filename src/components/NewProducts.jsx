import React from 'react'
import NewProduct1 from '../assets/new_products.avif'
import NewProduct2 from '../assets/new_products1.avif'
import NewProduct3 from '../assets/new_products2.avif'
import NewProduct4 from '../assets/new_products3.avif'

const NewProducts = () => {
  return (
    <div className='flex flex-col gap-7 mt-10'>
      <div className="flex justify-between mx-5">
        <h1 className="text-4xl font-bold">New collection</h1>
        <a href="#" className='text-xl text-grey'>SOON</a>
      </div>
      <div className='md:grid md:grid-cols-4'>
        <img src={NewProduct1} alt="" className='md:h-[600px] object-cover'/>
        <img src={NewProduct2} alt="" className='md:h-[600px] object-cover'/>
        <img src={NewProduct3} alt="" className='md:h-[600px] object-cover'/>
        <img src={NewProduct4} alt="" className='md:h-[600px] object-cover'/>
      </div>
    </div>
  )
}

export default NewProducts
