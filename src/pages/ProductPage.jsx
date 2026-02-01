import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { productsLists } from '../components/ProductLists' 
import Banner2 from '../assets/banner2.avif'
import Products from '../components/Products'

const ProductPage = () => {
  const[products, setProducts] = useState(productsLists);
  const{name} = useParams()
  const product = products.find(p => p.name === name);
  const mayLike = products.filter(like => like.category === product.category)

  if(!product){
    return <h2>Product not found</h2>
  }

  return (
    <div className='grid gap-14'>
      <div className="flex gap-2 text-grey mx-6">
        <Link to= "/" className='hover:text-black'>Home /</Link>
        <Link to= "/products" className='hover:text-black'>Products /</Link>
        <Link to= "/products/name" className='hover:text-black'>{name}</Link>
      </div>
      <div className="grid gap-8 md:grid-cols-2 md:mx-6">
        <div className='grid gap-6'>
          <img src={product.image} alt="" className='h-[580px] w-[100%] object-cover'/>
          <img src={Banner2} alt="" />
        </div>
        <div className="grid gap-4 mx-4 md:mx-0">
          <h3 className='text-2xl text-grey'>{product.category}</h3>
          <h1 className='text-4xl'>{name}</h1>
          <h2 className='text-3xl'>${product.price}</h2>
          <h3 className='text-2xl text-red-500'>Out of stock</h3>
          <div className='flex gap-4'>
            {product.colors.map(color => 
              <p className='product-btn'>{color}</p>
            )}
          </div>
          <div className='flex gap-4'>
            {product.sizes.map(size => 
              <p className='product-btn'>{size}</p>
            )}
          </div>
          <div className='flex gap-4 items-center'>
            <div className="flex gap-6 border px-4 py-2 items-center">
              <p className='text-lg cursor-pointer'>-</p>
              <input type="text" value= '1' className='w-6 outline-none text-center'/>
              <p className='text-lg cursor-pointer'>+</p>
            </div>
            <button className='product-btn'>Add to Cart</button>
          </div>

          <div className="grid gap-2 md:grid-cols-2">
            <div className='text-green-500'><p >Estimated Delivery: Within 3 days</p></div>
            <div className='text-green-500'><p>Delivery date: January 7-11</p></div>
          </div>

          <div className="grid gap-2">
            <h2 className='text-3xl'>Description</h2>
            <p className='text-lg'>{product.description}</p>
          </div>

          <div className="grid gap-2">
            <h2 className='text-3xl'>Returns</h2>
            <p className='text-lg'>Free standard shipping on orders $50+ and free 60-day returns for Minna Members.</p>
          </div>

        </div>
      </div>

      {/* <div className="w-screen bg-yellow-300 py-6 flex gap-4">
        <h1 className='text-2xl '>NEW SEASON</h1>
        <h1 className='text-2xl '>*</h1>
        <h1 className='text-2xl '>%20 DISCOUNT</h1>
      </div> */}

      <div className='mx-4'>
        <div className='flex justify-between mx-4 mb-6'>
          <h1 className="text-4xl">You May Like</h1>
          <Link to="/" className='text-xl text-grey'>See all</Link>
        </div>
        <div className='grid gap-14 md:grid-cols-3 md:gap-2 xl:grid-cols-4 mb-14'>
          {mayLike.map(likeProduct => 
            <Link to={`/products/${likeProduct.name}`} key = {likeProduct.id} className='card'>
              <img src={likeProduct.image} alt={likeProduct.name} className='rounded-xs h-[420px] md:h-[300px] lg:h-[420px] object-cover'/>
              <h3 className='text-lg'>{likeProduct.name}</h3>
              <h3 className='text-lg text-red-400 font-bold'>${likeProduct.price}</h3>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductPage
