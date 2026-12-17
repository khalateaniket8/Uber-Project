import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RideUpPanel from '../components/RideUpPanel'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ConfirmRide from '../components/ConfirmRide'

const CaptainHome = () => {
 
    const [rideUpPopPanel, setRideUpPopPanel] = useState(false);
    const [captainDetails, setCaptainDetails] = useState(true);
    const [confirmRide, setConfirmRide] = useState(false);
    const rideUpPopPanelRef = useRef(null)
    const captainDetailsRef = useRef(null)
    const confirmRideRef = useRef(null)

    useGSAP(function() {
        if(rideUpPopPanel) {
            gsap.to(rideUpPopPanelRef.current, {
                transform: 'translateY(0)'
            })
        }
        else{
             gsap.to(rideUpPopPanelRef.current, {
                transform: 'translateY(100%)'
      })
    }
}, [rideUpPopPanel])

useGSAP(function() {
        if(captainDetails) {
            gsap.to(captainDetailsRef.current, {
                transform: 'translateY(0)'
            })
        }
        else{
             gsap.to(captainDetailsRef.current, {
                transform: 'translateY(100%)'
      })
    }
}, [captainDetails])

useGSAP(function() {
        if(confirmRide) {
            gsap.to(confirmRideRef.current, {
                transform: 'translateY(0)'
            })
        }
        else{
             gsap.to(confirmRideRef.current, {
                transform: 'translateY(100%)'
      })
    }
}, [confirmRide])



  return (
    <div className='h-screen w-full overflow-hidden'>
      
      <div className='h-1/2 w-full relative'>
        
        <img
          className='h-full w-full object-cover'
          src='https://cdn.theatlantic.com/thumbor/BlEOtTo9L9mjMLuyCcjG3xYr4qE=/0x48:1231x740/960x540/media/img/mt/2017/04/IMG_7105/original.png'
          alt=''
        />

        <div className=' absolute top-5 left-5 right-5 flex justify-between items-center'>

          <img
            className=' h-10'
            src='https://1000logos.net/wp-content/uploads/2021/04/Uber-logo.png'
            alt=''
          />

          <Link
            to='/captain-login'
            className=' bg-white rounded-full p-1'
          >
            <i className="ri-logout-box-r-line text-3xl"></i>
          </Link>

        </div>

      </div>

      <div
      ref={captainDetailsRef}
      className='fixed bottom-0 w-full p-2 mb-4 bg-white'>
        <CaptainDetails setCaptainDetails={setCaptainDetails} setRideUpPopPanel={setRideUpPopPanel} />
      </div>
     
     

     <div
     ref={rideUpPopPanelRef}
     className='fixed bottom-0 w-full mb-4 bg-white p-2'>
        <RideUpPanel setRideUpPopPanel={setRideUpPopPanel}/>
      </div>

      <div
      ref={confirmRideRef}
     className='fixed bottom-0 w-full mb-4 bg-white p-2 '>
        <ConfirmRide setConfirmRide={setConfirmRide} setCaptainDetails={setCaptainDetails}/>
      </div>

     </div>
  )
}

export default CaptainHome