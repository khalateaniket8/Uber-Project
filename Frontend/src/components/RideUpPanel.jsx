import React from 'react'

const RideUpPanel = (props) => {
  return (
    <div>
        <h2 onClick={() => {
      props.setRideUpPopPanel(true)
        }} 
        className='flex justify-center text-3xl'> <i className="ri-arrow-down-wide-line"></i> </h2>
      <div className=''>
        <h1 className='text-3xl font-semibold ml-6'>New Ride Available!</h1>
      </div>

      <div className='flex flex-row m-8 justify-between bg-amber-300 rounded p-2'>
        <div className='flex flex-row'>
            <img className='h-15 w-15 rounded-full' src='https://tse4.mm.bing.net/th/id/OIP.a4UV8SDvl6wJhxVorUXtSwHaLH?r=0&pid=Api&h=220&P=0' alt=''/>
            
            <h1 className='mt-3 ml-5 text-2xl font-bold'> Aniket Khalate</h1>
        </div>
        <div>
           <span className='text-2xl font-semibold'>2.2 KM</span> 
        </div>
      </div>

      <div className='flex flex-row gap-4 ml-6 mt-5'>
        <h2 className='mt-3'><i className=" text-2xl ri-map-pin-fill"></i></h2>
        <div className='flex flex-col ml-6'>
        <h1 className='text-xl font-bold'>662/11-A</h1>
        <p className='font-semibold'>Kankariya Talab, Bhopal</p>
        </div>
      </div>

      <div className='flex flex-row gap-4 ml-6 mt-5'>
        <h2 className='mt-3'><i className="text-2xl ri-map-pin-line"></i></h2>
        <div className='flex flex-col ml-6'>
        <h1 className='text-xl font-bold'>562/11-A</h1>
        <p className='font-semibold'>Kankariya, Talab, Pune</p>
        </div>

      </div>

      <div className='flex flex-row gap-4 ml-6 mt-5'>
        <h2 className='mt-3'><i className="text-2xl ri-wallet-3-fill"></i></h2>
        <div className='flex flex-col ml-6'>
        <h1 className='text-xl font-bold'>$193.20</h1>
        <h3 className='font-semibold'>Cash Cash</h3>
        </div>
      </div>

      <div>
        <button
        onClick={() => {
         props.setRideUpPopPanel(true)
        }}
        className='bg-amber-700 w-full p-2 mt-5 rounded text-xl font-bold active:scale-95'>Confirm</button>
      </div>

      <div>
        <button
        onClick={() => {
  props.setRideUpPopPanel(true)
        }}
        className='bg-orange-500 w-full p-2 mt-5 rounded text-xl font-bold active:scale-95'>Ignore</button>
      </div>
    </div>
  )
}

export default RideUpPanel
