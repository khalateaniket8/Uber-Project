import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const CaptainLogOut = () => {
   const Navigate = useNavigate()

   useEffect( () => {
    localStorage.removeItem("token")

    Navigate('/captain-login')
   })
  return (
    <div>
      captain logging out..
    </div>
  )
}

export default CaptainLogOut
