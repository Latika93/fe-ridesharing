import { Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import Start from './pages/Start'
import UserLogin from './pages/UserLogin'
import UserSignup from './pages/UserSignup'
import Captainlogin from './pages/Captainlogin'
import CaptainSignup from './pages/CaptainSignup'
import Home from './pages/Home'
import UserProtectWrapper from './pages/UserProtectWrapper'
import UserLogout from './pages/UserLogout'
import CaptainHome from './pages/CaptainHome'
import CaptainProtectWrapper from './pages/CaptainProtectWrapper'
import CaptainLogout from './pages/CaptainLogout'
import Riding from './pages/Riding'
import CaptainRiding from './pages/CaptainRiding'
import Profile from './pages/Profile'
import EmailVerification from './components/EmailVerification'
import ProtectedRoute from './components/ProtectedRoute'
import { ThemeProvider } from './context/ThemeContext'
import 'remixicon/fonts/remixicon.css'

const App = () => {

  return (
    <Provider store={store}>
      <ThemeProvider>
        <div>
          <Routes>
            <Route path='/' element={<Start />} />
            <Route path='/login' element={<UserLogin />} />
            <Route path='/signup' element={<UserSignup />} />
            <Route path='/captain-login' element={<Captainlogin />} />
            <Route path='/captain-signup' element={<CaptainSignup />} />
            <Route path='/verify-email' element={<EmailVerification />} />

            {/* Protected Routes */}
            <Route path='/profile' element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />

            <Route path='/home' element={
              <ProtectedRoute allowedRoles={['ROLE_RIDER']}>
                <Home />
              </ProtectedRoute>
            } />

            <Route path='/riding' element={
              <ProtectedRoute allowedRoles={['ROLE_RIDER']}>
                <Riding />
              </ProtectedRoute>
            } />

            <Route path='/captain-home' element={
              <ProtectedRoute allowedRoles={['ROLE_DRIVER']}>
                <CaptainHome />
              </ProtectedRoute>
            } />

            <Route path='/captain-riding' element={
              <ProtectedRoute allowedRoles={['ROLE_DRIVER']}>
                <CaptainRiding />
              </ProtectedRoute>
            } />

            <Route path='/user/logout' element={
              <ProtectedRoute allowedRoles={['ROLE_RIDER']}>
                <UserLogout />
              </ProtectedRoute>
            } />

            <Route path='/captain/logout' element={
              <ProtectedRoute allowedRoles={['ROLE_DRIVER']}>
                <CaptainLogout />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </ThemeProvider>
    </Provider>
  )
}

export default App