'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { createTheme, ThemeProvider as MUIThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as EmotionThemeProvider } from '@emotion/react';


const ThemeContext = createContext({
    toggleTheme: () => {},
    darkMode: false,
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        // Read the theme preference from local storage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setDarkMode(savedTheme === 'dark');
        }
    }, []);

    const theme = createTheme({
        palette: {
            mode: darkMode ? 'dark' : 'light',
            primary: {
                main: darkMode ? '#c9b68c' : '#9e2a2b', // Dark: tan accent / Light: maroon
            },
            secondary: {
                main: darkMode ? '#8fae8b' : '#006837', // Dark: sage / Light: green
            },
            background: {
                default: darkMode ? '#17201b' : '#fdfaf6', // Dark: deep forest / Light: warm cream
                paper: darkMode ? '#1f2b25' : '#f3e8d6', // Dark: forest green panels 
            },
            text: {
                primary: darkMode ? '#f3f1ea' : '#800000', // Dark: soft cream / Light: maroon
                secondary: darkMode ? '#d6d2c4' : '#800000', // Dark: muted cream / Light: maroon
            },
        },
        components: {
            // MUI lightens dark-mode surfaces with a white overlay; turn it off so
            // panels and the nav bar stay true forest green.
            MuiPaper: {
                styleOverrides: { root: { backgroundImage: 'none' } },
            },
        },
        typography: {
            "fontFamily": `var(--font-alkatra), "system-ui", "sans-serif"`,
        }
    });

    const toggleTheme = () => {
        // Save only on an explicit toggle, so the initial (light) render can't
        // overwrite a saved "dark" preference before it's been read.
        const next = !darkMode;
        localStorage.setItem('theme', next ? 'dark' : 'light');
        setDarkMode(next);
    };

    return (
        <ThemeContext.Provider value={{ toggleTheme, darkMode }}>
            <MUIThemeProvider theme={theme}>
            <EmotionThemeProvider theme={theme}>
                    <CssBaseline />
                    {children}
                </EmotionThemeProvider>
            </MUIThemeProvider>
        </ThemeContext.Provider>
    );
}
