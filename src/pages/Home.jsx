import React from 'react'
import ProductList from '../products/ProductList'

export default function Home(){
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <ProductList/>
    </div>
  )
}
