'use client';
import * as React from 'react';
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import Image from 'next/image';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Fab from '@mui/material/Fab';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useTheme } from '@mui/material/styles';

const companyLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Scholarships', href: '/scholarships' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact Us', href: '/contact' }
];

const solutionsLinks = [
    { name: 'Study Abroad', href: '/services/study-abroad' },
    { name: 'Work Visa', href: '/services/work-visa' },
    { name: 'Visit Visa', href: '/services/visit-visa' },
    { name: 'Immigration', href: '/services/immigration' }
];

export default function Footer() {
    const theme = useTheme();
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <Box
                component="footer"
                sx={{
                    bgcolor: 'background.paper',
                    color: 'white',
                    py: { xs: 3, md: 4 },
                    mt: 'auto',
                    position: 'relative'
                }}
            >
                <Container maxWidth="lg">
                    {/* Top Section: Logo & Description */}
                    <Box sx={{ mb: { xs: 2, md: 4 } }}>
                        <Box sx={{ mb: { xs: 1, md: 2 } }}>
                            <Box sx={{ position: 'relative', width: { xs: 260, md: 320 }, height: { xs: 65, md: 90 } }}>
                                <Image
                                    src="/images/HIFAN-LOGO.png"
                                    alt="Hifan Global"
                                    fill
                                    style={{ objectFit: 'contain', objectPosition: 'left center' }}
                                />
                            </Box>
                        </Box>
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'rgba(255,255,255,0.7)',
                                lineHeight: 1.6,
                                fontSize: { xs: '0.8rem', md: '0.875rem' },
                                maxWidth: '700px',
                            }}
                        >
                            Hifan Global is your one-stop shop for IT, Marketing, and Consultancy services. We empower businesses with innovative solutions to achieve global excellence.
                        </Typography>
                    </Box>

                    {/* Bottom Section: 3 Columns */}
                    <Grid container spacing={{ xs: 2, md: 2 }}>

                        {/* Column 2: Company Links */}
                        <Grid item xs={6} sm={6} md={3}>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'primary.main',
                                    fontWeight: 600,
                                    mb: 2,
                                    fontSize: '1.1rem'
                                }}
                            >
                                Company
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                {companyLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        style={{
                                            textDecoration: 'none',
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: '0.875rem',
                                            transition: 'color 0.3s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#14b8a6'}
                                        onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </Box>
                        </Grid>

                        {/* Column 3: Solutions Links */}
                        <Grid item xs={6} sm={6} md={3}>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'primary.main',
                                    fontWeight: 600,
                                    mb: 2,
                                    fontSize: '1.1rem'
                                }}
                            >
                                Solutions
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                {solutionsLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        style={{
                                            textDecoration: 'none',
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: '0.875rem',
                                            transition: 'color 0.3s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#14b8a6'}
                                        onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </Box>
                        </Grid>

                        {/* Column 4: Contact Info */}
                        <Grid item xs={12} sm={6} md={3} sx={{ mt: { xs: 0, md: 0 } }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'primary.main',
                                    fontWeight: 600,
                                    mb: 2,
                                    fontSize: '1.1rem'
                                }}
                            >
                                Contact Info
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: '0.875rem',
                                            lineHeight: 1.6
                                        }}
                                    >
                                      19-CL, Block B, Abdalians Housing Society, lahore
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: '0.875rem'
                                        }}
                                    >
                                        +923394040831
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: '0.875rem'
                                        }}
                                    >
                                        info@hifanconsultants.com
                                    </Typography>
                                </Box>

                                {/* Social Icons */}
                                <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                                    <IconButton
                                        component="a"
                                        href="https://www.facebook.com/share/14bodCoGxqJ/?mibextid=wwXIfr"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Facebook"
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '&:hover': {
                                                color: '#14b8a6',
                                                bgcolor: 'rgba(20,184,166,0.1)',
                                                transform: 'scale(1.1)',
                                                transition: 'all 0.3s ease'
                                            }
                                        }}
                                    >
                                        <FacebookIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton
                                        component="a"
                                        href="https://www.instagram.com/hifanconsultants?igsh=ajZxb3NraXB2ZXdu"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram"
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '&:hover': {
                                                color: '#14b8a6',
                                                bgcolor: 'rgba(20,184,166,0.1)',
                                                transform: 'scale(1.1)',
                                                transition: 'all 0.3s ease'
                                            }
                                        }}
                                    >
                                        <InstagramIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton
                                        component="a"
                                        href="https://www.linkedin.com/company/hifan-global-trading-pvt-ltd/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        sx={{
                                            color: 'rgba(255,255,255,0.7)',
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                            '&:hover': {
                                                color: '#14b8a6',
                                                bgcolor: 'rgba(20,184,166,0.1)',
                                                transform: 'scale(1.1)',
                                                transition: 'all 0.3s ease'
                                            }
                                        }}
                                    >
                                        <LinkedInIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>

                    {/* Bottom Section: Copyright & Legal Links */}
                    <Box
                        sx={{
                            mt: { xs: 3, md: 6 },
                            pt: { xs: 2, md: 3 },
                            borderTop: '1px solid rgba(255,255,255,0.1)',
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'rgba(255,255,255,0.5)',
                                fontSize: '0.875rem'
                            }}
                        >
                            © 2024 Hifan Global. All rights reserved.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 3 }}>
                            <Link
                                href="/terms-of-service"
                                style={{
                                    textDecoration: 'none',
                                    color: 'rgba(255,255,255,0.5)',
                                    fontSize: '0.875rem',
                                    transition: 'color 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#14b8a6'}
                                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                            >
                                Terms of Service
                            </Link>
                            <Link
                                href="/privacy-policy"
                                style={{
                                    textDecoration: 'none',
                                    color: 'rgba(255,255,255,0.5)',
                                    fontSize: '0.875rem',
                                    transition: 'color 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#14b8a6'}
                                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                            >
                                Privacy Policy
                            </Link>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* Scroll to Top Button */}
            {showScrollTop && (
                <Fab
                    onClick={scrollToTop}
                    sx={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': {
                            bgcolor: 'primary.dark',
                            transform: 'scale(1.1)',
                        },
                        transition: 'all 0.3s ease',
                        zIndex: 1000
                    }}
                    aria-label="scroll to top"
                >
                    <KeyboardArrowUpIcon />
                </Fab>
            )}
        </>
    );
}
