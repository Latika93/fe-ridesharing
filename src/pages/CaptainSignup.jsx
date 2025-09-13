import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CaptainDataContext } from '../context/CapatainContext'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { useTheme } from '../context/ThemeContext'
import Notification from '../components/Notification'
import ThemedComponent from '../components/ThemedComponent'

const CaptainSignup = () => {

  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [licenseNumber, setLicenseNumber] = useState('')
  const [vehicleMake, setVehicleMake] = useState('')
  const [vehicleModel, setVehicleModel] = useState('')
  const [vehicleYear, setVehicleYear] = useState('')
  const [vehicleColor, setVehicleColor] = useState('')
  const [vehiclePlateNumber, setVehiclePlateNumber] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')


  const { captain, setCaptain } = React.useContext(CaptainDataContext)
  const { switchTheme } = useTheme()

  // Set driver theme on component mount
  useEffect(() => {
    switchTheme('driver')
  }, [switchTheme])


  const submitHandler = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      const driverData = {
        username,
        email,
        password,
        licenseNumber,
        vehicleMake,
        vehicleModel,
        vehicleYear,
        vehicleColor,
        vehiclePlateNumber
      }

      const response = await authService.registerDriver(driverData)

      if (response) {
        setSuccess('Registration successful! Please check your email for verification link.')
        setCaptain(response)

        // Clear form
        setUsername('')
        setEmail('')
        setPassword('')
        setLicenseNumber('')
        setVehicleMake('')
        setVehicleModel('')
        setVehicleYear('')
        setVehicleColor('')
        setVehiclePlateNumber('')
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <ThemedComponent className="min-h-screen" style={{ background: 'var(--background-color)' }}>
      <div className='py-5 px-5 h-screen flex flex-col justify-between'>
        <div>
          <img className='w-20 mb-3' src="https://www.svgrepo.com/show/505031/uber-driver.svg" alt="" />

          <Notification
            type="error"
            message={error}
            onClose={() => setError('')}
          />

          <Notification
            type="success"
            message={success}
            onClose={() => setSuccess('')}
          />

          <form onSubmit={(e) => {
            submitHandler(e)
          }}>

            <h3 className='text-lg w-full font-medium mb-2'>Username</h3>
            <input
              required
              className='bg-[#eeeeee] w-full rounded-lg px-4 py-2 border text-lg placeholder:text-base mb-7'
              type="text"
              placeholder='Enter username'
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
              }}
            />

            <h3 className='text-lg font-medium mb-2'>What's our Captain's email</h3>
            <input
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
              }}
              className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
              type="email"
              placeholder='email@example.com'
            />

            <h3 className='text-lg font-medium mb-2'>Enter Password</h3>

            <input
              className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
              }}
              required type="password"
              placeholder='password'
            />

            <h3 className='text-lg font-medium mb-2'>License Information</h3>
            <input
              required
              className='bg-[#eeeeee] w-full rounded-lg px-4 py-2 border text-lg placeholder:text-base mb-7'
              type="text"
              placeholder='License Number'
              value={licenseNumber}
              onChange={(e) => {
                setLicenseNumber(e.target.value)
              }}
            />

            <h3 className='text-lg font-medium mb-2'>Vehicle Information</h3>
            <div className='flex gap-4 mb-7'>
              <input
                required
                className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
                type="text"
                placeholder='Vehicle Make'
                value={vehicleMake}
                onChange={(e) => {
                  setVehicleMake(e.target.value)
                }}
              />
              <input
                required
                className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
                type="text"
                placeholder='Vehicle Model'
                value={vehicleModel}
                onChange={(e) => {
                  setVehicleModel(e.target.value)
                }}
              />
            </div>
            <div className='flex gap-4 mb-7'>
              <input
                required
                className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
                type="text"
                placeholder='Vehicle Year'
                value={vehicleYear}
                onChange={(e) => {
                  setVehicleYear(e.target.value)
                }}
              />
              <input
                required
                className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
                type="text"
                placeholder='Vehicle Color'
                value={vehicleColor}
                onChange={(e) => {
                  setVehicleColor(e.target.value)
                }}
              />
            </div>
            <input
              required
              className='bg-[#eeeeee] w-full rounded-lg px-4 py-2 border text-lg placeholder:text-base mb-7'
              type="text"
              placeholder='Vehicle Plate Number'
              value={vehiclePlateNumber}
              onChange={(e) => {
                setVehiclePlateNumber(e.target.value)
              }}
            />

            <button
              type="submit"
              disabled={isLoading}
              className='text-white font-semibold mb-3 rounded-lg px-4 py-2 w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200'
              style={{
                background: 'var(--primary-gradient)',
                boxShadow: 'var(--shadow-medium)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'var(--primary-hover)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'var(--primary-gradient)'
              }}
            >
              {isLoading ? 'Creating Account...' : 'Create Captain Account'}
            </button>

          </form>
          <p className='text-center'>Already have a account? <Link to='/captain-login' className='text-blue-600'>Login here</Link></p>
        </div>
        <div>
          <p className='text-[10px] mt-6 leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy
            Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
        </div>
      </div>
    </ThemedComponent>
  )
}

export default CaptainSignup