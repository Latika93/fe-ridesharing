import React, { createContext, useContext, useState } from 'react';
import { riderTheme } from '../themes/riderTheme';
import { driverTheme } from '../themes/driverTheme';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState('rider'); // Default to rider theme

    const themes = {
        rider: riderTheme,
        driver: driverTheme
    };

    const switchTheme = (themeName) => {
        setCurrentTheme(themeName);
    };

    const value = {
        theme: themes[currentTheme],
        currentTheme,
        switchTheme,
        themes
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

