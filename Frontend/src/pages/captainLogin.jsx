import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainContext';

const CaptainLogin = () => {

  const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [captainData, setCaptainData] = useState({});

      const Navigate = useNavigate()
      const {captain, setCaptain} = React.useContext(CaptainDataContext)

  
      const submitHandler = async(e) => {
       e.preventDefault();
  
       const captainData = {
          email:email,
          password: password
       }

       const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/login`,captainData)

       if(response.status === 201) {
        const data = response.data

        setCaptain(data.captain)
        localStorage.setItem('token', data.token)
        Navigate('/captain-home')
       }
  
       setEmail('');
       setPassword('');
      }

  return (
      <div className='h-screen w-full text-black p-5'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <div>
        <h1  className='text-3xl font-bold text-cyan-800 flex flex-col'>Uber <span>→</span></h1>
        
        <h1 className='text-2xl mt-5 font-bold'>What's Your Email</h1>

        <input className='border-2 w-full p-2 mt-3 text-xl bg-cyan-100' type='email' required placeholder='xyz@xyz.com' 
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
        }}/>

        <h1 className='text-2xl mt-5 font-bold'>Enter Password</h1>

        <input  className='border-2 w-full p-2 mt-3 text-xl bg-cyan-100'  type='password' required placeholder='Password'
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
        }}/>

        <button className='border-2 mt-6 w-full flex text-center p-2 bg-amber-700 font-bold active:scale-95 rounded items-center justify-center'> Log In </button>

        </div>

        <div className='flex flex-row mt-5 justify-center'>
        <h1>Join a fleet?</h1>
        <Link to='/captain-register' className='text-blue-400 ml-2'> Register In As Captain</Link>
        </div>

        <Link to='/login' className='border-2 w-full mt-50 p-2 bg-amber-400 rounded flex items-center text-center justify-center'> login as a User</Link>

      </form>
    </div>
  )
}

export default CaptainLogin
