import React, { useRef, useState } from 'react'
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import 'remixicon/fonts/remixicon.css'
import LocationSeaching from '../components/locationSeaching';
import VehicleChoosePanel from '../components/VehicleChoosePanel';
import ConfirmRidePanel from '../components/ConfirmRidePanel';
import LookingVehicleRider from '../components/LookingVehicleRider';


const Home = () => {
 
  const [pickUp, setPickUp] = useState('');
  const [destination, setDestination] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanelOpen, setVehiclePanelOpen] = useState(false);
  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const [VehicleFound, setVehicleFound] = useState(false);

  const panelRef = useRef(null)
  const panelCloseRef = useRef(null)
  const vehiclePanelRef = useRef(null)
  const confirmRidePanelRef = useRef(null)
  const vehicleFoundRef = useRef(null)

  const submitHandler = ( (e) => {
  e.preventDefault()
  })

  useGSAP(function() {
    if(panelOpen) {
      gsap.to(panelRef.current,{
        height:'70%',
        opacity: 1
      })
      gsap.to(panelCloseRef.current, {
        opacity:1
      })
    } else {
     gsap.to(panelRef.current, {
      height: '0%',
      opacity:1
     })
     gsap.to(panelCloseRef.current, {
      opacity:0
     })
    }
  }, [panelOpen])


  useGSAP(function () {
    if(vehiclePanelOpen) {
    gsap.to(vehiclePanelRef.current, {
      transform: 'translateY(0)'
    })
    }
    else {
      gsap.to(vehiclePanelRef.current, {
      transform: 'translateY(100%)'
    })
    }
  },[vehiclePanelOpen])

  useGSAP(function () {
    if(confirmRidePanel) {
    gsap.to(confirmRidePanelRef.current, {
      transform: 'translateY(0)'
    })
    }
    else {
      gsap.to(confirmRidePanelRef.current, {
      transform: 'translateY(100%)'
    })
    }
  },[confirmRidePanel])

  useGSAP(function () {
    if(VehicleFound) {
      gsap.to(vehicleFoundRef.current, {
        transform: 'translateY(0)'
      })
    }
    else{
        gsap.to(vehicleFoundRef.current, {
          transform: 'translateY(100%)'
        })
    }
  }, [VehicleFound])


  return (
    <div className='h-screen w-full relative overflow-hidden'>
      <img className='w-16 mt-6 absolute ml-5' src='https://tb-static.uber.com/prod/udam-assets/27004754-7c1c-4edb-a014-c0fc2017e66e.svg' alt=''/>

      <div className='h-full w-full'>
        <img className='h-full w-full object-fit' src='https://i2-prod.mylondon.news/article16106961.ece/ALTERNATES/s1200b/2_Uber-pink-cars.jpg' alt=''/>
      </div>
       
      <div className='flex flex-col justify-end h-screen absolute top-0 w-full'>

       <div className='bg-white bottom-0 w-full p-5 h-[30%] relative'>
         
         <h5
         ref={panelCloseRef}
         onClick={() => {
          setPanelOpen(false)
         }}
          className='absolute right-8 top-2 opacity-0'>
           <svg className='w-10' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 15.6315L20.9679 10.8838L20.0321 9.11619L12 13.3685L3.9679 9.11619L3.03212 10.8838L12 15.6315Z"></path></svg>
         </h5>

        <h2 className='text-3xl font-semibold mb-4'> Find a trip</h2>

        <form
        onSubmit={(e) => {
          submitHandler(e)
        }}
         className='flex flex-col gap-3'>

          <input
          onClick={() => {
            setPanelOpen(true)
          }}
          value={pickUp}
          onChange={(e) => {
           setPickUp(e.target.value)
          }}
          className='bg-cyan-200 px-10 py-3 text-lg rounded font-bold' type='text' placeholder='Add a pick-up location'/>

          <input
           onClick={() => {
            setPanelOpen(true)
          }}
          value={destination}
          onChange={(e) => {
           setDestination(e.target.value)
          }}
          className='bg-cyan-200 px-10 py-3 text-lg rounded font-bold' type='text' placeholder='Enter your destination'/>

           <div className='absolute line h-23 w-1 bg-black left-7 top-[35%]'/>

        </form>
       </div>

       <div
       ref={panelRef}
        className='w-full h-[70%] bg-white opacity-0'>

          <LocationSeaching vehiclePanelOpen={vehiclePanelOpen} setVehiclePanelOpen={setVehiclePanelOpen}/>
        </div>

        

    </div>


    <div
    ref={vehiclePanelRef}
     className='fixed bottom-0 w-full mb-4 bg-white p-2 translate-y-full'>

      < VehicleChoosePanel setVehiclePanelOpen={setVehiclePanelOpen} setConfirmRidePanel={setConfirmRidePanel}/>

    
    </div>

    <div
    ref={confirmRidePanelRef}
     className='fixed bottom-0 w-full mb-4 bg-white p-2 translate-y-full'>

      <ConfirmRidePanel setVehicleFound={setVehicleFound} />

    </div>

    <div
    ref={vehicleFoundRef}
     className='fixed bottom-0 w-full mb-4 bg-white p-2 translate-y-full'>
       <LookingVehicleRider setVehicleFound={setVehicleFound} />
      

    </div>
      

    </div>
     
  )
}

export default Home