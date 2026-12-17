import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const CaptainProtectedWrapper = ({children}) => {

    const Navigate = useNavigate()
   const token = localStorage.getItem('token')

   useEffect(() => {
    if(!token) {
    Navigate('/captain-login')
}
}, [Navigate]) 

  return (
    <>
      {children}
    </>
  )
}

export default CaptainProtectedWrapper
