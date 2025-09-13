import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectUser, selectUserRole, selectIsAuthenticated, getUserProfile, getDriverProfile, getRiderProfile, logoutUser } from '../store/slices/authSlice'
import { useTheme } from '../context/ThemeContext'
import ThemedComponent from '../components/ThemedComponent'

const Profile = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { switchTheme } = useTheme()

    const user = useSelector(selectUser)
    const userRole = useSelector(selectUserRole)
    const isAuthenticated = useSelector(selectIsAuthenticated)

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/')
            return
        }

        // Set theme based on user role
        if (userRole === 'ROLE_DRIVER') {
            switchTheme('driver')
        } else {
            switchTheme('rider')
        }

        // Fetch user profile data based on role and ID
        if (user && user.id) {
            console.log('Fetching profile for user:', user.id, 'with role:', userRole)
            if (userRole === 'ROLE_DRIVER') {
                // Fetch driver profile data
                dispatch(getDriverProfile(user.id))
            } else if (userRole === 'ROLE_RIDER') {
                // Fetch rider profile data
                dispatch(getRiderProfile(user.id))
            }
        } else {
            console.log('User or user.id not found:', user)
        }
    }, [isAuthenticated, userRole, user, dispatch, navigate, switchTheme])

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap()
            navigate('/')
        } catch (error) {
            console.error('Logout error:', error)
            // Force logout even if server request fails
            navigate('/')
        }
    }

    const getRoleDisplayName = (role) => {
        switch (role) {
            case 'ROLE_DRIVER':
                return 'Captain'
            case 'ROLE_RIDER':
                return 'Rider'
            default:
                return 'User'
        }
    }

    const getRoleIcon = (role) => {
        switch (role) {
            case 'ROLE_DRIVER':
                return '🚗'
            case 'ROLE_RIDER':
                return '👤'
            default:
                return '👤'
        }
    }

    if (!isAuthenticated) {
        return null
    }

    return (
        <ThemedComponent className="min-h-screen" style={{ background: 'var(--background-color)' }}>
            <div className="p-6 max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-6">
                        <div className="text-4xl mr-4">{getRoleIcon(userRole)}</div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
                            <p className="text-gray-600">Welcome back, {user?.username || 'User'}!</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="border-b pb-4">
                            <h2 className="text-lg font-semibold text-gray-800 mb-2">Account Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Username</label>
                                    <p className="mt-1 text-sm text-gray-900">{user?.username || 'N/A'}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Role</label>
                                    <p className="mt-1 text-sm text-gray-900">{getRoleDisplayName(userRole)}</p>
                                </div>
                                {user?.email && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                        <p className="mt-1 text-sm text-gray-900">{user.email}</p>
                                    </div>
                                )}
                                {user?.phone && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Phone</label>
                                        <p className="mt-1 text-sm text-gray-900">{user.phone}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Driver-specific information */}
                        {userRole === 'ROLE_DRIVER' && (
                            <div className="border-b pb-4">
                                <h2 className="text-lg font-semibold text-gray-800 mb-2">Vehicle Information</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {user?.vehicleMake && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Vehicle Make</label>
                                            <p className="mt-1 text-sm text-gray-900">{user.vehicleMake}</p>
                                        </div>
                                    )}
                                    {user?.vehicleModel && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Vehicle Model</label>
                                            <p className="mt-1 text-sm text-gray-900">{user.vehicleModel}</p>
                                        </div>
                                    )}
                                    {user?.vehicleYear && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Vehicle Year</label>
                                            <p className="mt-1 text-sm text-gray-900">{user.vehicleYear}</p>
                                        </div>
                                    )}
                                    {user?.vehicleColor && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Vehicle Color</label>
                                            <p className="mt-1 text-sm text-gray-900">{user.vehicleColor}</p>
                                        </div>
                                    )}
                                    {user?.vehiclePlateNumber && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Plate Number</label>
                                            <p className="mt-1 text-sm text-gray-900">{user.vehiclePlateNumber}</p>
                                        </div>
                                    )}
                                    {user?.licenseNumber && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">License Number</label>
                                            <p className="mt-1 text-sm text-gray-900">{user.licenseNumber}</p>
                                        </div>
                                    )}
                                    {user?.isAvailable !== undefined && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Status</label>
                                            <p className={`mt-1 text-sm ${user.isAvailable ? 'text-green-600' : 'text-red-600'}`}>
                                                {user.isAvailable ? 'Available' : 'Busy'}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="border-b pb-4">
                            <h2 className="text-lg font-semibold text-gray-800 mb-2">Quick Actions</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {userRole === 'ROLE_DRIVER' ? (
                                    <>
                                        <button
                                            onClick={() => navigate('/captain-home')}
                                            className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
                                        >
                                            <div className="text-blue-600 font-semibold">Go to Captain Dashboard</div>
                                            <div className="text-sm text-blue-500">Manage your rides</div>
                                        </button>
                                        <button
                                            onClick={() => navigate('/captain-riding')}
                                            className="p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors"
                                        >
                                            <div className="text-green-600 font-semibold">Start Driving</div>
                                            <div className="text-sm text-green-500">Begin accepting rides</div>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => navigate('/home')}
                                            className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
                                        >
                                            <div className="text-blue-600 font-semibold">Book a Ride</div>
                                            <div className="text-sm text-blue-500">Find a driver</div>
                                        </button>
                                        <button
                                            onClick={() => navigate('/riding')}
                                            className="p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors"
                                        >
                                            <div className="text-green-600 font-semibold">Current Ride</div>
                                            <div className="text-sm text-green-500">Track your ride</div>
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                onClick={handleLogout}
                                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ThemedComponent>
    )
}

export default Profile
