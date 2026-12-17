import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { userDataContext } from '../context/userContext';

const UserRegister = () => {
  const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [firstName, setFirstName] = useState('');
      const [lastName, setLastName] = useState('');
      const [userData, setUserData] = useState({});

      const Navigate = useNavigate()
      const {user, setUser} = useContext(userDataContext)
  
      const submitHandler = async(e) => {
       e.preventDefault();
  
       const newUser = {
        fullName: `${firstName} ${lastName}`,
          email:email,
          password: password
       }

      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/auth/register`, newUser)


      if(response.status === 201) {
        const data = response.data

        setUser(data.user)
        localStorage.setItem('token', data.token)
        Navigate('/login');
      }
       setEmail('')
     setFirstName('')
     setLastName('')
     setPassword('')
    };

  return (
      <div className='h-screen w-full text-black p-5'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <div>
        <h1  className='text-3xl font-bold text-cyan-800'>Uber</h1>

         
         <h1 className='text-2xl mt-5 font-bold'>What's Your FullName</h1>
       <div className='flex flex-row gap-5'>
        <input className='border-2 w-full p-2 mt-3 text-xl bg-cyan-100' type='text' required placeholder='FirstName' 
        value={firstName}
        onChange={(e) => {
          setFirstName(e.target.value)
        }}/>

        <input className='border-2 w-full p-2 mt-3 text-xl bg-cyan-100' type='text' required placeholder='LastName' 
        value={lastName}
        onChange={(e) => {
          setLastName(e.target.value)
        }}/>
       </div>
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

        <button className='border-2 mt-6 w-full flex text-center p-2 bg-amber-700 font-bold active:scale-95 rounded items-center justify-center'> Create Account </button>

        </div>

        <div className='flex flex-row mt-5 justify-center'>
        <h1>Join a fleet?</h1>
        <Link to='/login' className='text-blue-400 ml-2'>Log In As User</Link>
        </div>

        <Link to='/captain-login' className='border-2 w-full mt-25 p-2 bg-amber-400 rounded flex items-center text-center justify-center'> Login as a Captain</Link>

      </form>
    </div>
  )
}

export default UserRegister








