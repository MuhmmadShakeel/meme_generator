import React from 'react'
import {useNavigate} from 'react-router-dom'
function Card({img,title}) {
  const navigate=useNavigate();
  return (
    <>
    <div>
        <div className="max-w-sm w-full bg-white rounded-2xl shadow-lg overflow-hidden">
    <img src={img} alt="cover" className="w-full h-48 object-cover"/>
    <div className="p-5">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">
        A short description of the card content. Use this for small pieces of text that explain what the card is about.
      </p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-indigo-600">Learn more →</span>
        <button
        onClick={()=>navigate(`/edit?url=${img}`)}
        className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300">
Edit        </button>
      </div>
    </div>
  </div>
    </div>
    </>
  )
}

export default Card
