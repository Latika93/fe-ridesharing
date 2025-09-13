import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../../services/authService'

// Async thunks for authentication
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials)
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const registerDriver = createAsyncThunk(
  'auth/registerDriver',
  async (driverData, { rejectWithValue }) => {
    try {
      const response = await authService.registerDriver(driverData)
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const registerRider = createAsyncThunk(
  'auth/registerRider',
  async (riderData, { rejectWithValue }) => {
    try {
      const response = await authService.registerRider(riderData)
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const getUserProfile = createAsyncThunk(
  'auth/getUserProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.getUserProfile()
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const getDriverProfile = createAsyncThunk(
  'auth/getDriverProfile',
  async (driverId, { rejectWithValue }) => {
    try {
      const response = await authService.getDriverProfile(driverId)
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const getRiderProfile = createAsyncThunk(
  'auth/getRiderProfile',
  async (riderId, { rejectWithValue }) => {
    try {
      const response = await authService.getRiderProfile(riderId)
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.logout()
      return response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Helper function to decode JWT token
const decodeToken = (token) => {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch (error) {
    return null
  }
}

// Helper function to check if token is expired
const isTokenExpired = (token) => {
  const decoded = decodeToken(token)
  if (!decoded || !decoded.exp) return true
  return Date.now() >= decoded.exp * 1000
}

// Initial state
const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  userRole: null, // 'DRIVER' or 'RIDER'
}

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Initialize auth state from localStorage
    initializeAuth: (state) => {
      const token = localStorage.getItem('token')
      if (token && !isTokenExpired(token)) {
        const decoded = decodeToken(token)
        state.token = token
        state.isAuthenticated = true
        state.userRole = decoded.roles || null
        state.user = {
          username: decoded.sub,
          roles: decoded.roles
        }
      } else {
        // Clear invalid token
        localStorage.removeItem('token')
        state.token = null
        state.isAuthenticated = false
        state.user = null
        state.userRole = null
      }
    },
    
    // Clear auth state
    clearAuth: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.userRole = null
      state.error = null
      localStorage.removeItem('token')
    },
    
    // Clear error
    clearError: (state) => {
      state.error = null
    },
    
    // Set user data
    setUser: (state, action) => {
      state.user = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.token = action.payload.token
        state.isAuthenticated = true
        
        // Decode token to get user info
        const decoded = decodeToken(action.payload.token)
        state.userRole = decoded.roles || null
        
        // Store user info from login response
        state.user = {
          id: action.payload.id,
          username: action.payload.username,
          roles: decoded.roles
        }
        
        console.log('Login successful - Payload:', action.payload)
        console.log('Login successful - User stored:', state.user)
        console.log('Login successful - User role:', state.userRole)
        
        // Store token in localStorage
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.token = null
        state.user = null
        state.userRole = null
      })
      
      // Register Driver cases
      .addCase(registerDriver.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerDriver.fulfilled, (state, action) => {
        state.isLoading = false
        // Registration successful, but user needs to verify email
      })
      .addCase(registerDriver.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Register Rider cases
      .addCase(registerRider.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerRider.fulfilled, (state, action) => {
        state.isLoading = false
        // Registration successful, but user needs to verify email
      })
      .addCase(registerRider.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Get User Profile cases
      .addCase(getUserProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = { ...state.user, ...action.payload }
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Get Driver Profile cases
      .addCase(getDriverProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getDriverProfile.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = { ...state.user, ...action.payload }
      })
      .addCase(getDriverProfile.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Get Rider Profile cases
      .addCase(getRiderProfile.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getRiderProfile.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = { ...state.user, ...action.payload }
      })
      .addCase(getRiderProfile.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Logout cases
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.userRole = null
        state.error = null
        localStorage.removeItem('token')
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false
        // Even if logout fails on server, clear local state
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.userRole = null
        state.error = action.payload
        localStorage.removeItem('token')
      })
  }
})

export const { initializeAuth, clearAuth, clearError, setUser } = authSlice.actions

// Selectors
export const selectAuth = (state) => state.auth
export const selectUser = (state) => state.auth.user
export const selectToken = (state) => state.auth.token
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectIsLoading = (state) => state.auth.isLoading
export const selectError = (state) => state.auth.error
export const selectUserRole = (state) => state.auth.userRole

export default authSlice.reducer
