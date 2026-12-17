import React from 'react'
import { Link } from 'react-router-dom'

const Start = () => {
  return (
     <div className='bg-black text-white h-screen w-full overflow-hidden'>
        <div className='relative'>
            <img className='w-full h-[80vh] object-cover' src='https://static.vecteezy.com/system/resources/previews/022/606/892/non_2x/city-pedestrian-crossing-with-a-red-light-defocussed-and-blurred-street-background-generative-ai-free-photo.jpg' alt=''/>

            <h1 className='absolute text-5xl top-5 left-8 text-white'>Uber</h1>
        </div>
        <div className='bg-white h-full text-black text-3xl'>
            <h1 className='flex items-center justify-center pt-3'>Get Started with Uber</h1>
            <Link to='/login' className='text-lg w-80 border-2 mt-8 p-3 bg-black text-white active:scale-95 rounded-2xl flex text-center items-center justify-center mx-auto'>Continue →</Link>
        </div>
    </div>
  )
}

export default Start
