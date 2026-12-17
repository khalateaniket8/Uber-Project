import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainContext';

const CaptainRegister = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const [vehicleColor, setVehicleColor] = useState('')
  const [vehiclePlate, setVehiclePlate] = useState('')
  const [vehicleCapacity, setVehicleCapacity] = useState('')
  const [vehicleType, setVehicleType] = useState('')

  const {captain, setCaptain} = React.useContext(CaptainDataContext)
  const Navigate = useNavigate()

  


  const submitHandler = async(e) => {
    e.preventDefault()

    const CaptainData = {
      fullName: {
    firstName: firstName,
    lastName: lastName
  },
      email: email,
      password: password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType
      }
    }
    
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/register`,CaptainData)

    if(response.status === 201) {
      const data = response.data

      setCaptain(data.captain)
      localStorage.setItem('token', data.token)
      Navigate('/captain-login')
    }

    setEmail('')
    setPassword('')
    setFirstName('')
    setLastName('')
    setVehicleColor('')
    setVehiclePlate('')
    setVehicleCapacity('')
    setVehicleType('')
  }

  return (
    <div className='h-screen w-full overflow-hidden text-black p-5'>

      <form onSubmit={submitHandler}>

        {/* Logo */}

        <h1 className='text-2xl font-bold text-cyan-800'>
          Uber <span>➡</span>
        </h1>


        {/* Full Name */}

        <h1 className='text-xl mt-3 font-bold'>
          What's Your FullName
        </h1>

        <div className='flex flex-row gap-4'>

          <input
            className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
            type='text'
            required
            placeholder='FirstName'
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value)
            }}
          />

          <input
            className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
            type='text'
            required
            placeholder='LastName'
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value)
            }}
          />

        </div>


        {/* Email */}

        <h1 className='text-xl mt-3 font-bold'>
          What's Your Email
        </h1>

        <input
          className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
          type='email'
          required
          placeholder='xyz@xyz.com'
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
          }}
        />


        {/* Password */}

        <h1 className='text-xl mt-3 font-bold'>
          Enter Password
        </h1>

        <input
          className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
          type='password'
          required
          placeholder='Password'
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
          }}
        />


        {/* Vehicle Information */}

        <h1 className='text-xl mt-3 font-bold'>
          Vehicle Information
        </h1>

        <div className='grid grid-cols-2 gap-4'>

          {/* Vehicle Color */}

          <input
            className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
            type='text'
            required
            placeholder='Vehicle Color'
            value={vehicleColor}
            onChange={(e) => {
              setVehicleColor(e.target.value)
            }}
          />


          {/* Vehicle Plate */}

          <input
            className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
            type='text'
            required
            placeholder='Vehicle Plate'
            value={vehiclePlate}
            onChange={(e) => {
              setVehiclePlate(e.target.value)
            }}
          />


          {/* Vehicle Capacity */}

          <input
            className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
            type='text'
            required
            placeholder='Vehicle Capacity'
            value={vehicleCapacity}
            onChange={(e) => {
              setVehicleCapacity(e.target.value)
            }}
          />


          {/* Vehicle Type */}

          <select
            className='border-2 w-full p-1.5 mt-2 text-lg bg-cyan-100 rounded'
            required
            value={vehicleType}
            onChange={(e) => {
              setVehicleType(e.target.value)
            }}
          >

            <option value='' disabled>
              Select Vehicle Type
            </option>

            <option value='auto'>
              Auto
            </option>

            <option value='car'>
              Car
            </option>

            <option value='motorcycle'>
              Motorcycle
            </option>

          </select>

        </div>


        {/* Create Account */}

        <button
          type='submit'
          className='border-2 mt-4 w-full p-1.5 bg-amber-700 font-bold active:scale-95 rounded'
        >
          Create Account
        </button>


        {/* Captain Login */}

        <div className='flex flex-row mt-3 justify-center'>

          <h1>
            Join a fleet?
          </h1>

          <Link
            to='/captain-login'
            className='text-blue-400 ml-2'
          >
            Log In As Captain
          </Link>

        </div>


        {/* User Login */}

        <Link
          to='/login'
          className='border-2 w-full mt-4 p-1.5 bg-amber-400 rounded flex items-center justify-center'
        >
          Login as a User
        </Link>

      </form>

    </div>
  )
}

export default CaptainRegister