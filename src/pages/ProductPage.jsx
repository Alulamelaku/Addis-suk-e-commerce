import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function ProductPage(){
  const { id } = useParams()
  const [p, setP] = useState(null)
  const navigate = useNavigate()
console.log("Product page");
  useEffect(()=>{
    axios.get('http://localhost:4000/api/products/'+id)
      .then(res => setP(res.data))
      .catch(err => console.error(err))
  },[id])

  if(!p) return <div>Loading...</div>

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('cart')||'[]')
    cart.push({ product_id: p.id, quantity: 1 })
    localStorage.setItem('cart', JSON.stringify(cart))
    navigate('/cart')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">{p.title}</h2>
      <p className="text-sm text-gray-700">{p.description}</p>
      <div className="mt-4">
        <span className="font-bold text-lg">${p.price}</span>
        <div className="mt-2">
          <button onClick={addToCart} className="px-4 py-2 bg-blue-600 text-white rounded">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
