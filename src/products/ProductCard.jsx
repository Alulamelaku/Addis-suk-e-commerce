import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({p}){
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold"><Link to={'/product/'+p.id}>{p.title}</Link></h3>
      <p className="text-sm text-gray-600">{p.description}</p>
      <div className="mt-2 flex justify-between items-center">
        <span className="font-bold">${p.price}</span>
        <span className="text-xs">Stock: {p.stock}</span>
      </div>
    </div>
  )
}
