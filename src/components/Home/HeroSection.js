'use client';
import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Link from 'next/link';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function HeroSection() {
    const [isPaused, setIsPaused] = useState(false);

    const particlesInit = useCallback(async engine => {
        await loadSlim(engine);
    }, []);

    const particlesLoaded = useCallback(async container => {
        // container reference
    }, []);

    return (
        <Box
            sx={{
                bgcolor: '#021210', // Deep dark theme background
                color: 'white',
                minHeight: { xs: '85vh', md: '90vh' }, // Full viewport height feel
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                zIndex: 1
            }}
        >
            {/* Particles Background */}
            <Box sx={{ position: 'absolute', top: 10, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <Particles
                    id="tsparticles"
                    init={particlesInit}
                    loaded={particlesLoaded}
                    options={{
                        fullScreen: { enable: false },
                        background: { color: { value: "transparent" } },
                        fpsLimit: 200,
                        interactivity: {
                            events: {
                                onHover: { enable: true, mode: "grab" },
                                resize: true,
                            },
                            modes: {
                                grab: { distance: 140, links: { opacity: 1 } },
                            },
                        },
                        particles: {
                            color: { value: "#14b8a6" },
                            links: {
                                color: "#14b8a6",
                                distance: 150,
                                enable: true,
                                opacity: 0.2,
                                width: 1,
                            },
                            move: {
                                direction: "none",
                                enable: !isPaused,
                                outModes: { default: "bounce" },
                                random: false,
                                speed: 0.5, // Slow, ambient movement
                                straight: false,
                            },
                            number: {
                                density: { enable: true, area: 800 },
                                value: 120,
                            },
                            opacity: { value: 0.5 },
                            shape: { type: "circle" },
                            size: { value: { min: 1, max: 3 } },
                        },
                        detectRetina: true,
                    }}
                    style={{ width: '100%', height: '100%', position: 'absolute', zIndex: 0 }}
                />
            </Box>

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', pt: { xs: 10, md: 2 } }}>

                {/* Main Heading Layout */}
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'flex-start', md: 'flex-end' }, justifyContent: 'space-between', gap: { xs: 3, md: 6 } }}>

                    {/* BIG TEXT - Resembling "TOGETHER WE REIN>ENTED" style but with existing content */}
                    {/* Added negative margin top to move it "a little up" as requested */}
                    <Box sx={{ maxWidth: { xs: '100%', md: '65%' } }}>
                        {/* Top Label - Moved here for tighter grouping */}
                        <Typography
                            variant="h6"
                            sx={{
                                color: 'primary.main',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: 2,
                                mb: 1,
                                display: 'block',
                                fontSize: { xs: '0.75rem', md: '1.25rem' }
                            }}
                        >
                            Building Trust. Compelling the Youth.
                        </Typography>

                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '2rem', sm: '3rem', md: '4.5rem' },
                                lineHeight: { xs: 1.0, md: 0.9 },
                                letterSpacing: -1,
                                textTransform: 'uppercase',
                                color: 'white'
                            }}
                        >
                            Your Global
                            <Box component="span" sx={{ color: 'primary.main' }}>Future</Box> Starts Here
                        </Typography>
                    </Box>

                    {/* Right Side Description & CTA */}
                    <Box sx={{ maxWidth: { xs: '100%', md: '30%' }, pb: 2 }}>
                        <Box sx={{
                            width: 40,
                            height: 4,
                            bgcolor: 'primary.main',
                            mb: { xs: 2, md: 4 }
                        }} />

                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5, color: 'white', fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
                            Shaping your tomorrow, today.
                        </Typography>

                        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mb: { xs: 2.5, md: 4 }, lineHeight: 1.7, fontSize: { xs: '0.875rem', md: '1rem' } }}>
                            Expert guidance for Study Abroad, Work Visas, Visit Visas, and Immigration. Join 2000+ specialized universities and top global destinations.
                        </Typography>

                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            endIcon={<ArrowForwardIcon />}
                            component={Link}
                            href="/contact"
                            sx={{
                                px: 4,
                                py: 1.5,
                                fontSize: '1rem',
                                textTransform: 'none',
                                fontWeight: 600
                            }}
                        >
                            Free Consultation
                        </Button>
                    </Box>
                </Box>

                {/* Bottom Controls - hidden on mobile to reduce clutter */}
                <Box sx={{ maxWidth: 100, display: { xs: 'none', md: 'block' } }}>
                    <Tooltip title={isPaused ? "play background video" : "pause background video"} arrow>
                        <IconButton
                            onClick={() => setIsPaused(!isPaused)}
                            sx={{
                                color: 'primary.main',
                                width: 50,
                                height: 50,
                                '&:hover': {
                                    bgcolor: 'rgba(20, 184, 166, 0.1)',
                                }
                            }}
                        >
                            {isPaused ? <PlayArrowIcon /> : <PauseIcon />}
                        </IconButton>
                    </Tooltip>
                </Box>

            </Container>
        </Box>
    );
}
