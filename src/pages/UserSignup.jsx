import React, { useState, useContext, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { UserDataContext } from '../context/UserContext'
import { useTheme } from '../context/ThemeContext'
import Notification from '../components/Notification'
import ThemedComponent from '../components/ThemedComponent'



const UserSignup = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [preferences, setPreferences] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const navigate = useNavigate()
  const { user, setUser } = useContext(UserDataContext)
  const { switchTheme } = useTheme()

  // Set rider theme on component mount
  useEffect(() => {
    switchTheme('rider')
  }, [switchTheme])




  const submitHandler = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      const riderData = {
        username,
        email,
        password,
        phoneNumber,
        paymentMethod,
        preferences
      }

      const response = await authService.registerRider(riderData)

      if (response) {
        setSuccess('Registration successful! Please check your email for verification link.')
        setUser(response)

        // Clear form
        setUsername('')
        setEmail('')
        setPassword('')
        setPhoneNumber('')
        setPaymentMethod('')
        setPreferences('')
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <ThemedComponent className="min-h-screen" style={{ background: 'var(--background-color)' }}>
      <div className='p-7 h-screen flex flex-col justify-between'>
        <div>
          <img className='w-16 mb-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s" alt="" />
          <h1 className='text-2xl font-bold text-gray-800 mb-2'>Rider Signup</h1>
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

            <h3 className='text-lg font-medium mb-2'>What's your email</h3>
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

            <h3 className='text-lg font-medium mb-2'>Phone Number</h3>
            <input
              required
              className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
              type="tel"
              placeholder='Enter phone number'
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value)
              }}
            />

            <h3 className='text-lg font-medium mb-2'>Payment Method</h3>
            <select
              required
              className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
              value={paymentMethod}
              onChange={(e) => {
                setPaymentMethod(e.target.value)
              }}
            >
              <option value="" disabled>Select Payment Method</option>
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="cash">Cash</option>
            </select>

            <h3 className='text-lg font-medium mb-2'>Preferences (Optional)</h3>
            <textarea
              className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
              placeholder='Enter your preferences (e.g., music, temperature, etc.)'
              value={preferences}
              onChange={(e) => {
                setPreferences(e.target.value)
              }}
              rows="3"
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
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>
          <p className='text-center'>Already have a account? <Link to='/login' className='text-blue-600'>Login here</Link></p>
        </div>
        <div>
          <p className='text-[10px] leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy
            Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
        </div>
      </div>
    </ThemedComponent>
  )
}

export default UserSignup