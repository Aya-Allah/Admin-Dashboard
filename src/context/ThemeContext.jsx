import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('dark');
    const [colorScheme, setColorScheme] = useState('Indigo');
    const [logoStyle, setLogoStyle] = useState('scan');

    const colors = {
        Indigo: { primary: '#6366F1', lighter: '#818CF8', gradient: 'linear-gradient(135deg, #6366F1, #4F46E5)' },
        Blue: { primary: '#3B82F6', lighter: '#60A5FA', gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)' },
        Purple: { primary: '#A855F7', lighter: '#C084FC', gradient: 'linear-gradient(135deg, #A855F7, #9333EA)' },
        Green: { primary: '#10B981', lighter: '#34D399', gradient: 'linear-gradient(135deg, #10B981, #059669)' },
        Orange: { primary: '#F97316', lighter: '#FB923C', gradient: 'linear-gradient(135deg, #F97316, #EA580C)' },
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        const root = document.documentElement;
        const activeColors = colors[colorScheme];
        root.style.setProperty('--primary', activeColors.primary);
        root.style.setProperty('--primary-lighter', activeColors.lighter);
        root.style.setProperty('--primary-gradient', activeColors.gradient);
    }, [theme, colorScheme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, colorScheme, setColorScheme, logoStyle, setLogoStyle }}>
            {children}
        </ThemeContext.Provider>
    );
};
