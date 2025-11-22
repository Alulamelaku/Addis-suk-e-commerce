import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Seller from './pages/Seller'
import Payment from './pages/PaymentPage'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-100">
      <Header/>
      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/product/:id' element={<ProductPage/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/checkout' element={<Checkout/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/seller' element={<Seller/>} />
          <Route path='/payment/:id' element={<Payment/>} />
        </Routes>
      </main>
    </div>
  )
}
