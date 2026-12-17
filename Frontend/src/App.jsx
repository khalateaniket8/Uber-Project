import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import UserLogin from './pages/userLogin'
import UserRegister from './pages/userRegister'
import CaptainLogin from './pages/captainLogin'
import CaptainRegister from './pages/captainRegister'
import Start from './pages/Start'
import UserProtectedWrapper from './pages/UserProtectedWrapper'
import UserLogOut from './pages/UserLogOut'
import CaptainHome from './pages/CaptainHome'
import CaptainProtectedWrapper from './pages/CaptainProtectedWrapper'
import CaptainLogOut from './pages/CaptainLogOut'
import Riding from './pages/Riding'

const App = () => {
  return (
    <div>
       <Routes>
        <Route path='/' element={<Start/>}/>
        <Route path='/login' element={<UserLogin/>}/>
        <Route path='/register' element={<UserRegister/>}/>
        <Route path='/captain-login' element={<CaptainLogin/>}/>
        <Route path='/captain-register' element={<CaptainRegister/>}/>
        <Route path='/riding' element={<Riding/>}/>
        <Route path='/home' element={
          <UserProtectedWrapper>
            <Home/>
          </UserProtectedWrapper>
        }/>
        <Route path='/logOut' element={<UserLogOut/>}/>
        <Route path='/captain-home' element={
         <CaptainProtectedWrapper>
           <CaptainHome/>
         </CaptainProtectedWrapper>
          }/>
          <Route path='captain-logOut' element={<CaptainLogOut/>}/>
      </Routes>
    </div>
  )
}

export default App
