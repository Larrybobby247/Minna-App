import React from 'react'

const Newsletter = () => {
  return (
    <div className='bg-light pt-8 px-5 pb-18'>
      <h1 className="text-4xl font-bold mb-8">Save 20% on Your Purchase Today.</h1>
      <label htmlFor="email" className='text-xl'>Email</label>
      <div className='md:flex md:gap-5 md:items-center md:mt-4'>
      <input type="email" placeholder='Enter your email' className='w-full border rounded-xs p-2 text-xl mt-4 md:mt-0'/>
      <input type="submit" value='Subscibe' className='w-full text-center mt-5 bg-black text-white py-3 text-lg md:py-2 md:mt-0'/>
      </div>
    </div>
  )
}

export default Newsletter
