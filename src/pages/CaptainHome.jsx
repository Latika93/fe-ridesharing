import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import CaptainDetails from '../components/CaptainDetails'
import RidePopUp from '../components/RidePopUp'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ConfirmRidePopUp from '../components/ConfirmRidePopUp'
import { useEffect, useContext } from 'react'
import { SocketContext } from '../context/SocketContext'
import { CaptainDataContext } from '../context/CapatainContext'
import { useTheme } from '../context/ThemeContext'
import { driverService, locationUtils } from '../services/driverService'
import { authService } from '../services/authService'
import { selectUser } from '../store/slices/authSlice'
import ThemedComponent from '../components/ThemedComponent'
import Notification from '../components/Notification'

const CaptainHome = () => {

    const [ridePopupPanel, setRidePopupPanel] = useState(false)
    const [confirmRidePopupPanel, setConfirmRidePopupPanel] = useState(false)
    const [driverProfile, setDriverProfile] = useState(null)
    const [isAvailable, setIsAvailable] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const [locationWatchId, setLocationWatchId] = useState(null)

    const ridePopupPanelRef = useRef(null)
    const confirmRidePopupPanelRef = useRef(null)
    const [ride, setRide] = useState(null)

    const dispatch = useDispatch()
    const { socket } = useContext(SocketContext)
    const { captain } = useContext(CaptainDataContext)
    const { switchTheme } = useTheme()
    const user = useSelector(selectUser)

    // Set driver theme on component mount
    useEffect(() => {
        switchTheme('driver')
    }, [switchTheme])

    // Load driver profile on component mount
    useEffect(() => {
        const loadDriverProfile = async () => {
            try {
                setIsLoading(true)
                setError('')

                // Get user ID from Redux store
                const userId = user?.id
                console.log('CaptainHome - User from Redux:', user)
                console.log('CaptainHome - User ID:', userId)
                if (!userId) {
                    throw new Error('Driver ID not found')
                }

                const profile = await driverService.getDriverProfile(userId)
                setDriverProfile(profile)
                setIsAvailable(profile.isAvailable)

            } catch (error) {
                setError(error.message)
            } finally {
                setIsLoading(false)
            }
        }

        loadDriverProfile()
    }, [captain])

    // Location tracking and socket connection
    useEffect(() => {
        if (!driverProfile) return

        socket.emit('join', {
            userId: driverProfile.driverId,
            userType: 'captain'
        })

        // Start location tracking
        const startLocationTracking = () => {
            const watchId = locationUtils.watchPosition(
                async (position) => {
                    try {
                        // Update location via API
                        await driverService.updateDriverLocation(driverProfile.driverId, {
                            latitude: position.latitude,
                            longitude: position.longitude,
                            speed: position.speed || 0,
                            heading: position.heading || 0
                        })

                        // Also emit to socket for real-time updates
                        socket.emit('update-location-captain', {
                            userId: driverProfile.driverId,
                            location: {
                                ltd: position.latitude,
                                lng: position.longitude
                            }
                        })
                    } catch (error) {
                        console.error('Failed to update location:', error)
                    }
                },
                (error) => {
                    console.error('Location tracking error:', error)
                }
            )
            setLocationWatchId(watchId)
        }

        startLocationTracking()

        return () => {
            if (locationWatchId) {
                locationUtils.clearWatch(locationWatchId)
            }
        }
    }, [driverProfile, socket])

    socket.on('new-ride', (data) => {

        setRide(data)
        setRidePopupPanel(true)

    })

    // Toggle driver availability status
    const toggleDriverStatus = async () => {
        try {
            if (!driverProfile) return

            const newStatus = !isAvailable
            await driverService.updateDriverStatus(driverProfile.driverId, newStatus)
            setIsAvailable(newStatus)

            // Update driver profile state
            setDriverProfile(prev => ({
                ...prev,
                isAvailable: newStatus
            }))

        } catch (error) {
            setError(error.message)
        }
    }

    async function confirmRide() {
        try {
            const response = await authService.authenticatedRequest('POST', '/rides/confirm', {
                rideId: ride._id,
                captainId: driverProfile?.driverId || captain._id,
            })

            setRidePopupPanel(false)
            setConfirmRidePopupPanel(true)
        } catch (error) {
            setError(error.message)
        }
    }


    useGSAP(function () {
        if (ridePopupPanel) {
            gsap.to(ridePopupPanelRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(ridePopupPanelRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [ridePopupPanel])

    useGSAP(function () {
        if (confirmRidePopupPanel) {
            gsap.to(confirmRidePopupPanelRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(confirmRidePopupPanelRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [confirmRidePopupPanel])

    if (isLoading) {
        return (
            <ThemedComponent className="min-h-screen flex items-center justify-center" style={{ background: 'var(--background-color)' }}>
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--primary-color)' }}></div>
                    <p style={{ color: 'var(--text-color)' }}>Loading driver profile...</p>
                </div>
            </ThemedComponent>
        )
    }

    return (
        <ThemedComponent className='h-screen' style={{ background: 'var(--background-color)' }}>
            <Notification
                type="error"
                message={error}
                onClose={() => setError('')}
            />

            <div className='fixed p-6 top-0 flex items-center justify-between w-screen z-20'>
                <img className='w-16' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
                <div className="flex items-center gap-4">
                    {/* Driver Status Toggle */}
                    <button
                        onClick={toggleDriverStatus}
                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isAvailable
                            ? 'text-white'
                            : 'text-white'
                            }`}
                        style={{
                            background: isAvailable
                                ? 'var(--primary-gradient)'
                                : 'var(--error-color)',
                            boxShadow: 'var(--shadow-medium)'
                        }}
                    >
                        {isAvailable ? '🟢 Online' : '🔴 Offline'}
                    </button>

                    <Link to='/captain/logout' className='h-10 w-10 flex items-center justify-center rounded-full' style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-small)' }}>
                        <i className="text-lg font-medium ri-logout-box-r-line" style={{ color: 'var(--text-color)' }}></i>
                    </Link>
                </div>
            </div>

            <div className='h-3/5'>
                <img className='h-full w-full object-cover' src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif" alt="" />
            </div>

            <div className='h-2/5 p-6'>
                <CaptainDetails driverProfile={driverProfile} />
            </div>
            <div ref={ridePopupPanelRef} className='fixed w-full z-10 bottom-0 translate-y-full px-3 py-10 pt-12' style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-large)' }}>
                <RidePopUp
                    ride={ride}
                    setRidePopupPanel={setRidePopupPanel}
                    setConfirmRidePopupPanel={setConfirmRidePopupPanel}
                    confirmRide={confirmRide}
                />
            </div>
            <div ref={confirmRidePopupPanelRef} className='fixed w-full h-screen z-10 bottom-0 translate-y-full px-3 py-10 pt-12' style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-large)' }}>
                <ConfirmRidePopUp
                    ride={ride}
                    setConfirmRidePopupPanel={setConfirmRidePopupPanel}
                    setRidePopupPanel={setRidePopupPanel}
                />
            </div>
        </ThemedComponent>
    )
}

export default CaptainHome