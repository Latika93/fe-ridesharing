import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useTheme } from '../context/ThemeContext';
import ThemedComponent from './ThemedComponent';

const EmailVerification = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        const verifyToken = async () => {
            const token = searchParams.get('token');

            if (!token) {
                setMessage('No verification token provided');
                setIsLoading(false);
                return;
            }

            try {
                const response = await authService.verifyToken(token);
                setMessage(response.message || 'Email verification successful!');
                setIsSuccess(true);
            } catch (error) {
                setMessage(error.message || 'Email verification failed');
                setIsSuccess(false);
            } finally {
                setIsLoading(false);
            }
        };

        verifyToken();
    }, [searchParams]);

    const handleContinue = () => {
        if (isSuccess) {
            // Navigate to appropriate login page
            navigate('/login');
        } else {
            // Navigate back to registration
            navigate('/signup');
        }
    };

    if (isLoading) {
        return (
            <ThemedComponent className="min-h-screen flex items-center justify-center" style={{ background: 'var(--background-color)' }}>
                <div className="max-w-md w-full rounded-lg shadow-md p-6" style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-large)' }}>
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">Verifying Email</h2>
                        <p className="text-gray-600">Please wait while we verify your email address...</p>
                    </div>
                </div>
            </ThemedComponent>
        );
    }

    return (
        <ThemedComponent className="min-h-screen flex items-center justify-center" style={{ background: 'var(--background-color)' }}>
            <div className="max-w-md w-full rounded-lg shadow-md p-6" style={{ background: 'var(--surface-color)', boxShadow: 'var(--shadow-large)' }}>
                <div className="text-center">
                    <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full mb-4 ${isSuccess ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                        {isSuccess ? (
                            <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        ) : (
                            <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        )}
                    </div>

                    <h2 className={`text-xl font-semibold mb-2 ${isSuccess ? 'text-green-900' : 'text-red-900'
                        }`}>
                        {isSuccess ? 'Email Verified!' : 'Verification Failed'}
                    </h2>

                    <p className={`text-sm mb-6 ${isSuccess ? 'text-green-700' : 'text-red-700'
                        }`}>
                        {message}
                    </p>

                    <button
                        onClick={handleContinue}
                        className={`w-full py-2 px-4 rounded-lg font-medium ${isSuccess
                            ? 'bg-green-600 hover:bg-green-700 text-white'
                            : 'bg-red-600 hover:bg-red-700 text-white'
                            } transition-colors duration-200`}
                    >
                        {isSuccess ? 'Continue to Login' : 'Try Again'}
                    </button>
                </div>
            </div>
        </ThemedComponent>
    );
};

export default EmailVerification;
