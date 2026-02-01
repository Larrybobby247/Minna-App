import React, { useState } from 'react'
import { productsLists } from './ProductLists'
import { Link } from 'react-router-dom';

const Products = () => {
  const[products, setProducts] = useState(productsLists);
  return (
    <div className='flex flex-col gap-7 mx-5 mt-10'>
      <div className="flex justify-between ">
        <h1 className="text-4xl font-bold">Products</h1>
        <a href="#" className='text-xl text-grey'>See all</a>
      </div>
      <div className='grid gap-14 md:grid-cols-3 md:gap-2 xl:grid-cols-4'>
        {products.map((product) => (
          <Link to={`/products/${product.name}`} key = {product.id} className='card'>
            <img src={product.image} alt={product.name} className='rounded-xs h-[420px] md:h-[300px] lg:h-[420px] object-cover'/>
            <h3 className='text-lg'>{product.name}</h3>
            <h3 className='text-lg text-red-400 font-bold'>${product.price}</h3>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Products
