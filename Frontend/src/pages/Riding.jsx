import React from 'react'
import { Link } from 'react-router-dom'

const Riding = () => {
  return (
    <div className='h-screen w-full'>
      <div className='h-1/2 w-full relative'>

        <img className='h-full w-full object-cover' src='https://cdn.theatlantic.com/thumbor/BlEOtTo9L9mjMLuyCcjG3xYr4qE=/0x48:1231x740/960x540/media/img/mt/2017/04/IMG_7105/original.png' alt=''/>

        <Link to='/home' className='absolute top-0 mt-7 ml-5 bg-white rounded-full'><i className="ri-home-fill text-3xl"></i></Link>

      </div>

      <div className='flex justify-between'>
    
        <img className='h-25 ' src='https://www.pngplay.com/wp-content/uploads/8/Uber-PNG-Photos.png' alt=''/>

        <div className='mr-3'>

        <h1 className='mt-4 text-xl font-semibold'> Aniket</h1>
        <h2 className='text-lg font-bold'>MP04 AB 1234</h2>
        <p className='font-semibold'>Maruti Suzuki Arina</p>

      </div>
      </div>

      <div className='flex flex-row gap-4 ml-6 mt-8'>
        <h2 className='mt-3'><i className=" text-2xl ri-map-pin-fill"></i></h2>
        <div className='flex flex-col ml-6'>
        <h1 className='text-xl font-bold'>662/11-A</h1>
        <p className='font-semibold'>Kankariya Talab, Bhopal</p>
        </div>
      </div>

      <div className='flex flex-row gap-4 ml-6 mb-10 mt-9'>
        <h2 className='mt-3'><i className="text-2xl ri-wallet-3-fill"></i></h2>
        <div className='flex flex-col ml-6'>
        <h1 className='text-xl font-bold'>$193.20</h1>
        <h3 className='font-semibold'>Cash Cash</h3>
        </div>
      </div>

      <button className='w-full bg-amber-700 p-2 rounded active:scale-95'>Make a payment</button>

    </div>
  )
}

export default Riding
