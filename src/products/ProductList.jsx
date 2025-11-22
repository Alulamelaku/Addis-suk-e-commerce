import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from './ProductCard'

export default function ProductList(){
  const [products, setProducts] = useState([])

  useEffect(()=>{
    axios.get('http://localhost:4000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  },[])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map(p => <ProductCard key={p.id} p={p} />)}
    </div>
  )
}
