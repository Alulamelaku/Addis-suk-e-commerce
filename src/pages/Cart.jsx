import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart(){
  const [cart, setCart] = useState([])
  const navigate = useNavigate()

  useEffect(()=> {
    setCart(JSON.parse(localStorage.getItem('cart')||'[]'))
  },[])

  function checkout(){
    navigate('/checkout')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      {cart.length===0 && <div>Your cart is empty. <Link to='/'>Continue shopping</Link></div>}
      {cart.map((it, idx) => <div key={idx}>{it.product_id} x {it.quantity}</div>)}
      {cart.length>0 && <button onClick={checkout} className="mt-4 px-4 py-2 bg-green-600 text-white rounded">Checkout</button>}
    </div>
  )
}
