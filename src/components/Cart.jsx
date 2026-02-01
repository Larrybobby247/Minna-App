import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

const Cart = ({cart, showCart}) => {

  return (
    <div className={`fixed top-0 right-[-100%] h-full bg-white w-full sm:w-[640px] ${cart ? 'show-cart' : 'hide-cart'} transition-all duration-300 opacity-0`}>
      <div className="flex justify-between py-8 px-6 items-center border-b border-light">
        <div className="flex gap-3 items-center gap-5">
            <h1 className='text-3xl font-bold'>Your Cart</h1>
            <h3 className='text-xl font-bold bg-light px-2 rounded-full h-fit '>0</h3>
        </div>
        <div className='cursor-pointer'>
            <FontAwesomeIcon icon= {faTimes} className='text-l bg-light p-3 rounded-xs' onClick={showCart}/>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center h-[60%]">
        <h1 className='text-xl font-bold'>Your Cart is Empty</h1>
        <p className='text-lg text-grey '>Add some items to the cart.</p>
      </div>

      <div className="flex flex-col border-t border-light p-6">
        <div className='flex justify-between'>
          <h1 className='text-xl font-bold'>Subtotal</h1>
          <h1 className='text-xl font-bold'>$0</h1>
        </div>
        <div className='mt-4'>
          <button className='disabled bg-grey py-2 w-full text-white text-lg'>Checkout</button>
        </div>
      </div>

    </div>
  )
}

export default Cart
