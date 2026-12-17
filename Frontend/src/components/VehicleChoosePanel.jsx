import React from 'react'

const VehicleChoosePanel = (props) => {
  return (
    <div>
      <h5
      onClick={() => {
        props.setVehiclePanelOpen(false)
      }}
       className='flex text-center justify-center'><i className=" text-3xl text-amber-800 ri-arrow-down-wide-fill"></i></h5>

      <h1 className='text-2xl mb-3 mt-2 font-semibold'>Choose Vehicle</h1>

      <div
      onClick={() => {
        props.setConfirmRidePanel(true)
      }}
       className='flex flex-row bg-white p-2 mb-4 border-2 rounded'>
      <img className='h-16 ' src='https://www.pngplay.com/wp-content/uploads/8/Uber-PNG-Photos.png' alt=''/>
       
       <div>
      <h2 className='text-xl font-semibold'>UberGo <span><i className="ri-user-fill"></i>4</span></h2>
      <h4 className='text-lg font-semibold'>2 mins away</h4>
      <p className='text-gray-500'>Affordable, Compact rides</p>
      </div>

      <h1 className='text-xl font-semibold'>$193.20</h1>

    </div>

     <div
     onClick={() => {
        props.setConfirmRidePanel(true)
      }}
     className='flex flex-row bg-white p-2 mb-4 border-2 rounded'>
      <img className='h-16 ' src='https://static.vecteezy.com/system/resources/previews/049/951/837/non_2x/motorcycle-rider-riding-on-a-black-background-png.png' alt=''/>
       
       <div>
      <h2 className='text-xl font-semibold ml-9'>UberGo <span><i className="ri-user-fill"></i>1</span></h2>
      <h4 className='text-lg font-semibold ml-9'>3 mins away</h4>
      <p className='text-gray-500'>Affordable, MotorCycle Rides</p>
      </div>

      <h1 className='text-xl font-semibold ml-9'>$65</h1>

    </div>

     <div
     onClick={() => {
        props.setConfirmRidePanel(true)
      }}
     className='flex flex-row bg-white p-2 mb-4 border-2 rounded'>
      <img className='h-16 ' src='https://tse4.mm.bing.net/th/id/OIP.gERohywpalGF3NjolmHt5wHaE7?r=0&pid=Api&h=220&P=0' alt=''/>
       
       <div>
      <h2 className='text-xl font-semibold ml-5'>UberGo <span><i className="ri-user-fill"></i>3</span></h2>
      <h4 className='text-lg font-semibold ml-6'>5 mins away</h4>
      <p className='text-gray-500'>Affordable, Auto Rides</p>
      </div>

      <h1 className='text-xl font-semibold ml-7'>$120.30</h1>

    </div>
    </div>
  )
}

export default VehicleChoosePanel
