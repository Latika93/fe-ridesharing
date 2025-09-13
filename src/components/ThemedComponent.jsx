import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemedComponent = ({ children, className = '', style = {}, ...props }) => {
    const { theme } = useTheme();

    const themedStyle = {
        ...style,
        '--primary-color': theme.colors.primary,
        '--primary-hover': theme.colors.primaryHover,
        '--secondary-color': theme.colors.secondary,
        '--accent-color': theme.colors.accent,
        '--background-color': theme.colors.background,
        '--surface-color': theme.colors.surface,
        '--text-color': theme.colors.text,
        '--text-secondary': theme.colors.textSecondary,
        '--success-color': theme.colors.success,
        '--error-color': theme.colors.error,
        '--warning-color': theme.colors.warning,
        '--border-color': theme.colors.border,
        '--primary-gradient': theme.gradients.primary,
        '--secondary-gradient': theme.gradients.secondary,
        '--shadow-small': theme.shadows.small,
        '--shadow-medium': theme.shadows.medium,
        '--shadow-large': theme.shadows.large,
        '--radius-small': theme.borderRadius.small,
        '--radius-medium': theme.borderRadius.medium,
        '--radius-large': theme.borderRadius.large,
        '--spacing-xs': theme.spacing.xs,
        '--spacing-sm': theme.spacing.sm,
        '--spacing-md': theme.spacing.md,
        '--spacing-lg': theme.spacing.lg,
        '--spacing-xl': theme.spacing.xl,
    };

    return (
        <div
            className={className}
            style={themedStyle}
            {...props}
        >
            {children}
        </div>
    );
};

export default ThemedComponent;

