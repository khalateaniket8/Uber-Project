import React from 'react'

const ConfirmRidePanel = (props) => {
  return (
    <div>

      <div>
        <h1 className='text-3xl font-semibold ml-6'>Confirm Your Ride</h1>
        <img className='h-25 ml-30' src='https://www.pngplay.com/wp-content/uploads/8/Uber-PNG-Photos.png' alt=''/>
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
            props.setVehicleFound(true)
        }}
        className='bg-amber-700 w-full p-2 mt-5 rounded text-xl font-bold active:scale-95'>Confirm</button>
      </div>

    </div>
  )
}

export default ConfirmRidePanel
