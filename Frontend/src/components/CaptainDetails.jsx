import React from 'react'

const CaptainDetails = (props) => {
  return (
    <div>
      <div className='m-3'>
        <div className='flex justify-between'>
            <div className='flex flex-row'>

            <img className='h-15 rounded-full border-2' src='https://static.vecteezy.com/system/resources/previews/026/992/004/non_2x/beautiful-model-girl-isolated-free-png.png' alt=''/>

            <h1 className='text-2xl font-semibold ml-6 mt-3'> Disha Patani</h1>
            </div>

            <div>
              <h1 className='text-3xl font-semibold'>₹295.20</h1>
              <h4 className='text-xl font-bold'>Earned</h4>
            </div>
        </div>
        </div>

        <div className='flex flex-row m-7 gap-20 bg-gray-200 p-4 rounded-2xl'>
            <div>
                <h2 className='text-3xl'><i className="ri-timer-2-line"></i></h2>
                <h4 className='text-2xl font-bold'><span>10.2</span></h4>
                <p className='font-semibold'> Hours Online</p>
            </div>

            <div>
                <h2 className='text-3xl'><i className="ri-timer-fill"></i></h2>
                <h3 className='text-2xl font-bold'><span>10.2</span></h3>
                <p className='font-semibold'>Hours Online</p>
            </div>

            <div>
                <h2 className='text-3xl'><i className="ri-calendar-view"></i></h2>
                <h3 className='text-2xl font-bold'><span>10.2</span></h3>
                <p className='font-semibold'>Hours Online</p>
            </div>
        </div>

        <div className='m-3'>
            <button
            onClick={() => {
          props.setRideUpPopPanel(true)
            }}
            className='bg-black text-white w-full p-1 rounded text-2xl font-semibold mt-15'>
                Available Rides
            </button>
        </div>

    </div>
  )
}

export default CaptainDetails
