import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, selectError, selectIsLoading, clearError } from '../store/slices/authSlice'
import { CaptainDataContext } from '../context/CapatainContext'
import { useTheme } from '../context/ThemeContext'
import Notification from '../components/Notification'
import ThemedComponent from '../components/ThemedComponent'

const Captainlogin = () => {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { switchTheme } = useTheme()
  const { captain, setCaptain } = React.useContext(CaptainDataContext)

  const error = useSelector(selectError)
  const isLoading = useSelector(selectIsLoading)

  // Set driver theme on component mount
  useEffect(() => {
    switchTheme('driver')
  }, [switchTheme])



  const submitHandler = async (e) => {
    e.preventDefault();

    // Clear any previous errors
    dispatch(clearError())

    try {
      const credentials = {
        username,
        password
      }

      const result = await dispatch(loginUser(credentials)).unwrap()
      console.log('Login successful:', result)

      // Set captain context for backward compatibility
      setCaptain({ username, id: result.id })

      // Navigate to profile page as requested
      navigate('/profile')
    } catch (error) {
      console.error('Login failed:', error)
      // Error is already handled by the auth slice
    }
  }
  return (
    <ThemedComponent className="min-h-screen" style={{ background: 'var(--background-color)' }}>
      <div className='p-7 h-screen flex flex-col justify-between'>
        <div>
          <img className='w-20 mb-3' src="https://www.svgrepo.com/show/505031/uber-driver.svg" alt="" />
          <h1 className='text-2xl font-bold mb-2'>Captain Login</h1>
          <Notification
            type="error"
            message={error}
            onClose={() => dispatch(clearError())}
          />

          <form onSubmit={(e) => {
            submitHandler(e)
          }}>
            <h3 className='text-lg font-medium mb-2'>Username</h3>
            <input
              required
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
              }}
              className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
              type="text"
              placeholder='Enter username'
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
              {isLoading ? 'Logging in...' : 'Login'}
            </button>

          </form>
          <p className='text-center'>Join a fleet? <Link to='/captain-signup' className='text-blue-600'>Register as a Captain</Link></p>
        </div>
        <div>
          <Link
            to='/login'
            className='bg-[#d5622d] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg placeholder:text-base'
          >Sign in as User        </Link>
        </div>
      </div>
    </ThemedComponent>
  )
}

export default Captainlogin