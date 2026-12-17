import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LocationSeaching = (props) => {
    const locations = [
        "22C, Near Aary Cafe, vpkbiet college, Baramati",
        "20B, Near Aniket Cafe, vpkbiet college, Baramati",
        "18H Near veer Cafe, vpkbiet college, Baramati",
        "12M Near Amey Cafe, vpkbiet college, Baramati",
    ]
  return (
    <div>
        {
            locations.map(function(elem, idx) {
                return <div
               key={idx}
                onClick={() => {
                props.setVehiclePanelOpen(true)
                }} 
                 className='flex flex-row p-2 ml-6 active:border-2 active:border-black bg-gray-100 gap-4 mb-6'>
        <h2 className='mt-3'><i className="ri-map-pin-fill text-3xl"></i></h2>
        <h2 className='text-lg font-bold'>{elem}</h2>
      </div>
            })
        }
       
    </div>
  )
}

export default LocationSeaching
