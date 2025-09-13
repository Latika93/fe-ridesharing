
import React, { useContext } from 'react'
import { CaptainDataContext } from '../context/CapatainContext'
import { useTheme } from '../context/ThemeContext'

const CaptainDetails = ({ driverProfile }) => {

    const { captain } = useContext(CaptainDataContext)
    const { theme } = useTheme()

    // Fallback to captain context if driverProfile is not available
    const displayName = driverProfile?.username || captain?.username || 'Driver'
    const vehicleInfo = driverProfile ?
        `${driverProfile.vehicleYear} ${driverProfile.vehicleMake} ${driverProfile.vehicleModel}` :
        'Vehicle Info'
    const licenseNumber = driverProfile?.licenseNumber || 'N/A'
    const plateNumber = driverProfile?.vehiclePlateNumber || 'N/A'
    const rating = driverProfile?.rating || 5.0
    const activeRides = driverProfile?.activeRides || 0

    return (
        <div>
            <div className='flex items-center justify-between'>
                <div className='flex items-center justify-start gap-3'>
                    <img className='h-10 w-10 rounded-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdlMd7stpWUCmjpfRjUsQ72xSWikidbgaI1w&s" alt="" />
                    <div>
                        <h4 className='text-lg font-medium capitalize' style={{ color: 'var(--text-color)' }}>
                            {displayName}
                        </h4>
                        <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
                            {vehicleInfo}
                        </p>
                    </div>
                </div>
                <div className='text-right'>
                    <h4 className='text-xl font-semibold' style={{ color: 'var(--primary-color)' }}>
                        ⭐ {rating.toFixed(1)}
                    </h4>
                    <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>Rating</p>
                </div>
            </div>

            {/* Vehicle Information */}
            <div className='mt-4 p-3 rounded-xl' style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-small)' }}>
                <h5 className='font-medium mb-2' style={{ color: 'var(--text-color)' }}>Vehicle Details</h5>
                <div className='grid grid-cols-2 gap-2 text-sm'>
                    <div>
                        <span style={{ color: 'var(--text-secondary)' }}>License:</span>
                        <span className='ml-1 font-medium' style={{ color: 'var(--text-color)' }}>{licenseNumber}</span>
                    </div>
                    <div>
                        <span style={{ color: 'var(--text-secondary)' }}>Plate:</span>
                        <span className='ml-1 font-medium' style={{ color: 'var(--text-color)' }}>{plateNumber}</span>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className='flex p-3 mt-4 rounded-xl justify-center gap-5 items-start' style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-small)' }}>
                <div className='text-center'>
                    <i className="text-3xl mb-2 font-thin ri-timer-2-line" style={{ color: 'var(--primary-color)' }}></i>
                    <h5 className='text-lg font-medium' style={{ color: 'var(--text-color)' }}>0</h5>
                    <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>Hours Online</p>
                </div>
                <div className='text-center'>
                    <i className="text-3xl mb-2 font-thin ri-car-line" style={{ color: 'var(--primary-color)' }}></i>
                    <h5 className='text-lg font-medium' style={{ color: 'var(--text-color)' }}>{activeRides}</h5>
                    <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>Active Rides</p>
                </div>
                <div className='text-center'>
                    <i className="text-3xl mb-2 font-thin ri-star-line" style={{ color: 'var(--primary-color)' }}></i>
                    <h5 className='text-lg font-medium' style={{ color: 'var(--text-color)' }}>{rating.toFixed(1)}</h5>
                    <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>Rating</p>
                </div>
            </div>
        </div>
    )
}

export default CaptainDetails