'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

const steps = [
    {
        number: 1,
        title: 'Assessment',
        description: 'We evaluate your academic background and career goals to match you with the best opportunities.',
        image: '/images/Assessment.jpg'
    },
    {
        number: 2,
        title: 'Matching',
        description: 'We find universities that specifically match your profile and future aspirations.',
        image: '/images/Matching.jpg'
    },
    {
        number: 3,
        title: 'Admission',
        description: 'We assist with all applications and documentation to ensure a smooth admission process.',
        image: '/images/Admission.jpg'
    },
    {
        number: 4,
        title: 'Visa Filing',
        description: 'We prepare and submit your visa application with expert guidance to maximize success.',
        image: '/images/Visa-Filing.png'
    },
    {
        number: 5,
        title: 'Departure',
        description: 'We prepare you for a successful start abroad with pre-departure briefings and support.',
        image: '/images/Departure.png'
    }
];

const TRANSITION_DURATION = 800; // ms — crossfade duration
const AUTO_INTERVAL = 5000;       // ms — time per slide

export default function OurSimpleProcess() {
    const [activeStep, setActiveStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const maxSteps = steps.length;

    const goToStep = useCallback((index) => {
        // Wrap around
        setActiveStep(((index % maxSteps) + maxSteps) % maxSteps);
    }, [maxSteps]);

    const handleNext = useCallback(() => {
        goToStep(activeStep + 1);
    }, [activeStep, goToStep]);

    const handlePrev = useCallback(() => {
        goToStep(activeStep - 1);
    }, [activeStep, goToStep]);

    const togglePlay = () => setIsPlaying((prev) => !prev);

    useEffect(() => {
        if (!isPlaying) return;
        const timer = setInterval(handleNext, AUTO_INTERVAL);
        return () => clearInterval(timer);
    }, [isPlaying, handleNext]);

    return (
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                {/* Section Header */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
                    <Typography
                        variant="h6"
                        color="primary"
                        gutterBottom
                        sx={{ fontWeight: 600, letterSpacing: 1, fontSize: { xs: '0.7rem', md: '1.25rem' } }}
                    >
                        OUR SIMPLE PROCESS
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.75rem' } }}
                    >
                        Your Journey to Success
                    </Typography>
                </Box>

                {/* Slideshow Container */}
                <Box
                    sx={{
                        position: 'relative',
                        width: '100%',
                        height: { xs: 220, sm: 320, md: 420 },
                        borderRadius: 3,
                        overflow: 'hidden',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
                    }}
                >
                    {/* Background images — all stacked, crossfade via opacity */}
                    {steps.map((step, index) => (
                        <Box
                            key={step.number}
                            component="img"
                            src={step.image}
                            alt={step.title}
                            sx={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                opacity: index === activeStep ? 1 : 0,
                                transition: `opacity ${TRANSITION_DURATION}ms ease-in-out`,
                                zIndex: 0,
                            }}
                        />
                    ))}

                    {/* Dark gradient overlay for text legibility */}
                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(135deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.18) 100%)',
                            zIndex: 1,
                        }}
                    />

                    {/* Step content — crossfade via opacity */}
                    {steps.map((step, index) => (
                        <Box
                            key={step.number}
                            sx={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                px: { xs: 3, sm: 5, md: 8 },
                                py: { xs: 4, md: 6 },
                                opacity: index === activeStep ? 1 : 0,
                                transform: index === activeStep ? 'translateY(0)' : 'translateY(16px)',
                                transition: `opacity ${TRANSITION_DURATION}ms ease-in-out, transform ${TRANSITION_DURATION}ms ease-in-out`,
                                zIndex: 2,
                                pointerEvents: index === activeStep ? 'auto' : 'none',
                            }}
                        >
                            {/* Step number badge */}
                            <Box
                                sx={{
                                    width: { xs: 44, md: 60 },
                                    height: { xs: 44, md: 60 },
                                    bgcolor: 'primary.main',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 700,
                                    fontSize: { xs: '1rem', md: '1.5rem' },
                                    color: 'white',
                                    mb: { xs: 1.5, md: 2.5 },
                                    boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                                }}
                            >
                                {step.number}
                            </Box>

                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 800,
                                    color: 'white',
                                    mb: { xs: 1, md: 2 },
                                    fontSize: { xs: '1.5rem', sm: '2rem', md: '3rem' },
                                    textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                                }}
                            >
                                {step.title}
                            </Typography>

                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'rgba(255,255,255,0.88)',
                                    fontWeight: 400,
                                    lineHeight: 1.7,
                                    maxWidth: 500,
                                    fontSize: { xs: '0.92rem', sm: '1rem', md: '1.15rem' },
                                    textShadow: '0 1px 4px rgba(0,0,0,0.4)',
                                }}
                            >
                                {step.description}
                            </Typography>
                        </Box>
                    ))}

                    {/* Dot indicators */}
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: { xs: 56, md: 20 },
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            gap: 1,
                            zIndex: 3,
                        }}
                    >
                        {steps.map((_, index) => (
                            <Box
                                key={index}
                                onClick={() => goToStep(index)}
                                sx={{
                                    width: index === activeStep ? 28 : 8,
                                    height: 8,
                                    borderRadius: 4,
                                    bgcolor: index === activeStep ? 'primary.main' : 'rgba(255,255,255,0.5)',
                                    cursor: 'pointer',
                                    transition: 'all 0.4s ease',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                                }}
                            />
                        ))}
                    </Box>

                    {/* Controls bar */}
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            px: { xs: 2, md: 3 },
                            py: 1,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                            zIndex: 3,
                        }}
                    >
                        {/* Play / Pause */}
                        <Button
                            onClick={togglePlay}
                            startIcon={isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
                            size="small"
                            sx={{
                                color: 'rgba(255,255,255,0.85)',
                                textTransform: 'none',
                                fontWeight: 500,
                                '&:hover': { color: 'white' },
                            }}
                        >
                            {isPlaying ? 'Pause' : 'Play'}
                        </Button>

                        {/* Prev / counter / Next */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <IconButton
                                onClick={handlePrev}
                                size="small"
                                sx={{
                                    color: 'white',
                                    bgcolor: 'rgba(255,255,255,0.12)',
                                    '&:hover': { bgcolor: 'primary.main' },
                                }}
                            >
                                <KeyboardArrowLeftIcon />
                            </IconButton>

                            <Typography
                                variant="body2"
                                sx={{ color: 'white', minWidth: 40, textAlign: 'center', fontWeight: 600 }}
                            >
                                {activeStep + 1} / {maxSteps}
                            </Typography>

                            <IconButton
                                onClick={handleNext}
                                size="small"
                                sx={{
                                    color: 'white',
                                    bgcolor: 'rgba(255,255,255,0.12)',
                                    '&:hover': { bgcolor: 'primary.main' },
                                }}
                            >
                                <KeyboardArrowRightIcon />
                            </IconButton>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
