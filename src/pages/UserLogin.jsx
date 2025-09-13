import React, { useState, useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, selectError, selectIsLoading, clearError } from '../store/slices/authSlice'
import { useTheme } from '../context/ThemeContext'
import Notification from '../components/Notification'
import ThemedComponent from '../components/ThemedComponent'

const UserLogin = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { switchTheme } = useTheme()
  const { user, setUser } = useContext(UserDataContext)

  const error = useSelector(selectError)
  const isLoading = useSelector(selectIsLoading)

  // Set rider theme on component mount
  useEffect(() => {
    switchTheme('rider')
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

      // Set user context for backward compatibility
      setUser({ username })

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
          <img className='w-16 mb-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s" alt="" />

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
          <p className='text-center'>New here? <Link to='/signup' className='text-blue-600'>Create new Account</Link></p>
        </div>
        <div>
          <Link
            to='/captain-login'
            className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg placeholder:text-base'
          >Sign in as Captain        </Link>
        </div>
      </div>
    </ThemedComponent>
  )
}

export default UserLogin