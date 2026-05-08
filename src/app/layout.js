import * as React from 'react';
import ThemeRegistry from '@/components/ThemeRegistry/ThemeRegistry';
import Header from '@/components/Layout/Header';
import AutoBreadcrumbs from '@/components/Layout/AutoBreadcrumbs';
import Footer from '@/components/Layout/Footer';
import Box from '@mui/material/Box';
import './globals.css';

export const metadata = {
    title: 'Hifan Global Consultants',
    description: 'Profeesional Education & Immigration Consultancy',
    icons: {
        icon: '/images/HIFAN-LOGO.png',
        apple: '/images/HIFAN-LOGO.png',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <ThemeRegistry>
                    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
                        <Header />
                        <AutoBreadcrumbs />
                        <Box component="main" sx={{ flexGrow: 1 }}>
                            {children}
                        </Box>
                        <Footer />
                    </Box>
                </ThemeRegistry>
            </body>
        </html>
    );
}
