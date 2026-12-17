import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const UserProtectedWrapper = ({children}) => {

    const Navigate = useNavigate()
    const token = localStorage.getItem("token")
  
    useEffect( () => {
      if(!token) {
        Navigate("/login")
    }
    }, [Navigate])

  return (
    <>
     {children} 
    </>
  )
}

export default UserProtectedWrapper
