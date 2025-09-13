import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'
import { selectIsAuthenticated, selectIsLoading, initializeAuth } from '../store/slices/authSlice'

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const dispatch = useDispatch()
    const location = useLocation()

    const isAuthenticated = useSelector(selectIsAuthenticated)
    const isLoading = useSelector(selectIsLoading)
    const userRole = useSelector(state => state.auth.userRole)

    useEffect(() => {
        // Initialize auth state from localStorage on app load
        dispatch(initializeAuth())
    }, [dispatch])

    // Show loading spinner while checking authentication
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/" state={{ from: location }} replace />
    }

    // Check role-based access if allowedRoles is specified
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
        // Redirect to profile page if user doesn't have required role
        return <Navigate to="/profile" replace />
    }

    return children
}

export default ProtectedRoute
