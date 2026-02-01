import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCancel, faCartShopping, faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import Cart from './Cart';
import { Link } from 'react-router-dom';
import NavImg from '../assets/nav-img.avif'

const Navbar = () => {
  const[nav, setNav] = useState(false);

  const showNav = () => {
    setNav(!nav)
  }

  const[cart, setCart] = useState(false);
    
  const showCart = () => {
    setCart(!cart)
  }

  return (
    <div className='flex justify-between items-center bg-white py-8 px-4 fixed top-0 left-0 w-screen'>
      <div className='flex gap-4 items-center'>
        <h1 className='text-3xl cursor-pointer' onClick={showNav}>=</h1>
        {/* <div className='hidden cursor-pointer'>
          <FontAwesomeIcon icon= {faTimes} className='text-xl'/>
        </div> */}
        <h3 className='text-md hidden md:block'>Women</h3>
        <h3 className='text-md hidden md:block'>Men</h3>
      </div>
      <div className="">
        <Link to='/' className='text-4xl'>MINNA</Link>
        </div>
      <div className="flex gap-4 items-center">
        <FontAwesomeIcon icon={faSearch} className='text-xl cursor-pointer'/>
        <FontAwesomeIcon icon={faCartShopping} className='text-xl cursor-pointer' onClick={showCart}/>
      </div>

      {/* nav-links */}
      <div className={`absolute bg-white top-26 left-[-100%] mx-5 flex justify-between w-[90%] p-10 ${nav ? 'show' : 'hide'} transition-all duration-500`}>
        <div className='flex flex-col gap-3'>
          <h2 className='text-xl font-bold'>Info</h2>
          <div className="flex flex-col gap-3">
            <li className='nav-links md:hidden'>Woman</li>
            <li className='nav-links md:hidden'>Men</li>
            <li className='nav-links'>Returns</li>
            <li className='nav-links'>Shipping</li>
            <li className='nav-links'>Order cancellation</li>
            <li className='nav-links'>Payment options</li>
            <li className='nav-links'>About</li>
            <li className='nav-links'>Contact</li>
            <li className='nav-links'>FAQ</li>
          </div>
        </div>
        <div className='hidden lg:flex flex-col gap-3'>
          <h2 className='text-xl font-bold'>MINNA's store</h2>
          <img src={NavImg} alt="" className='h-[240px] w-[600px] object-cover'/>
          <h3 className='text-lg'>Discover all</h3>
        </div>
      </div>
      <Cart cart={cart} showCart={showCart}/>
    </div>
  )
}

export default Navbar
