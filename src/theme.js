'use client';
import { createTheme } from '@mui/material/styles';
import { Inter } from 'next/font/google';

const inter = Inter({
    weight: ['300', '400', '500', '700'],
    subsets: ['latin'],
    display: 'swap',
});

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#14b8a6',
        },
        secondary: {
            main: '#b2dfdb',
        },
        background: {
            default: '#021210',
            paper: '#042421',
        },
        text: {
            primary: '#ffffff',
            secondary: '#b2dfdb',
        },
    },
    typography: {
        fontFamily: inter.style.fontFamily,
        h1: {
            fontWeight: 700,
            color: '#ffffff',
        },
        h2: {
            fontWeight: 600,
            color: '#14b8a6',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                    fontWeight: 600,
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                        transform: 'translateY(-8px)',
                        borderColor: '#14b8a6',
                        boxShadow: '0 14px 35px rgba(20, 184, 166, 0.22)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                        transform: 'translateY(-8px)',
                        borderColor: '#14b8a6',
                        boxShadow: '0 14px 35px rgba(20, 184, 166, 0.22)',
                    },
                },
            },
        },
    },
});

export default theme;
