'use client';
import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Link from 'next/link';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import FlightIcon from '@mui/icons-material/Flight';
import PublicIcon from '@mui/icons-material/Public';

const services = [
    {
        title: 'Study Abroad',
        description: 'Access 2000+ universities with end-to-end support for admissions, scholarships, and visas.',
        icon: <SchoolIcon fontSize="large" color="primary" />,
        href: '/services/study-abroad',
    },
    {
        title: 'Work Visa',
        description: 'Expert consultancy and processing for international employment permits and career growth.',
        icon: <WorkIcon fontSize="large" color="primary" />,
        href: '/services/work-visa',
    },
    {
        title: 'Visit Visa',
        description: 'Seamless handling of tourist, family, and business travel visa applications.',
        icon: <FlightIcon fontSize="large" color="primary" />,
        href: '/services/visit-visa',
    },
    {
        title: 'Immigration',
        description: 'Your pathway to Permanent Residency (PR) and legal relocation to top global destinations.',
        icon: <PublicIcon fontSize="large" color="primary" />,
        href: '/services/immigration',
    },
];

// Animated Text Component - reveals text word by word
function AnimatedText({ text, delay = 50 }) {
    const [displayedWords, setDisplayedWords] = useState([]);
    const [hasAnimated, setHasAnimated] = useState(false);
    const textRef = useRef(null);
    const words = text.split(' ');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated) {
                        setHasAnimated(true);

                        // Reveal words one by one
                        words.forEach((word, index) => {
                            setTimeout(() => {
                                setDisplayedWords((prev) => [...prev, word]);
                            }, index * delay);
                        });
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (textRef.current) {
            observer.observe(textRef.current);
        }

        return () => {
            if (textRef.current) {
                observer.unobserve(textRef.current);
            }
        };
    }, [hasAnimated, words, delay]);

    return (
        <span ref={textRef}>
            {displayedWords.map((word, index) => (
                <span
                    key={index}
                    style={{
                        opacity: 1,
                        animation: `fadeIn 0.3s ease-in`,
                        display: 'inline-block',
                        marginRight: '0.25em'
                    }}
                >
                    {word}
                </span>
            ))}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(5px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </span>
    );
}

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import IconButton from '@mui/material/IconButton';
import { useMobileCarousel } from '@/hooks/useMobileCarousel';

export default function ServicesOverview() {
    const {
        currentSlide,
        isPlaying,
        scrollContainerRef,
        handleScroll,
        handleNext,
        handlePrev,
        togglePlay
    } = useMobileCarousel(services.length, true, 3000);

    return (
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
                    <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 600, letterSpacing: 1, fontSize: { xs: '0.7rem', md: '1.25rem' } }}>
                        WHAT WE DO
                    </Typography>
                    <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.75rem' } }}>
                        Our Core Services
                    </Typography>
                </Box>

                <Grid
                    container
                    spacing={{ xs: 2, md: 4 }}
                    ref={scrollContainerRef}
                    onScroll={handleScroll}
                    sx={{
                        flexWrap: { xs: 'nowrap', md: 'wrap' },
                        overflowX: { xs: 'auto', md: 'visible' },
                        pb: { xs: 2, md: 0 },
                        '::-webkit-scrollbar': { display: 'none' },
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        scrollSnapType: { xs: 'x mandatory', md: 'none' },
                        scrollBehavior: 'smooth'
                    }}
                >
                    {services.map((service, index) => (
                        <Grid item xs={10} sm={6} md={3} key={service.title} sx={{
                            minWidth: { xs: '85vw', sm: '350px', md: 'auto' },
                            scrollSnapAlign: 'center'
                        }}>
                            <Card sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                bgcolor: 'background.paper',
                                transition: 'transform 0.3s',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 8px 24px rgba(20,184,166,0.1)'
                                }
                            }}>
                                <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 4 }}>
                                    <Box sx={{ mb: 2, display: 'inline-flex', p: 2, borderRadius: '50%', bgcolor: 'rgba(20,184,166,0.1)' }}>
                                        {service.icon}
                                    </Box>
                                    <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                                        {service.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        <AnimatedText text={service.description} delay={60} />
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
                                    <Button size="small" component={Link} href={service.href} sx={{ color: 'primary.main' }}>
                                        Learn More
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Mobile Controls */}
                <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', justifyContent: 'space-between', mt: 2, px: 1 }}>
                    {/* Play/Pause Button */}
                    <IconButton
                        onClick={togglePlay}
                        sx={{
                            bgcolor: 'rgba(0,0,0,0.05)',
                            borderRadius: 1,
                            color: 'primary.main',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.1)' }
                        }}
                    >
                        {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
                    </IconButton>

                    {/* Navigation Buttons and Counter */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <IconButton
                            onClick={handlePrev}
                            sx={{
                                bgcolor: 'rgba(0,0,0,0.05)',
                                borderRadius: 1,
                                color: 'primary.main',
                                '&:hover': { bgcolor: 'rgba(0,0,0,0.1)' }
                            }}
                        >
                            <KeyboardArrowLeftIcon />
                        </IconButton>

                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, minWidth: 40, textAlign: 'center' }}>
                            {currentSlide + 1} / {services.length}
                        </Typography>

                        <IconButton
                            onClick={handleNext}
                            sx={{
                                bgcolor: 'rgba(0,0,0,0.05)',
                                borderRadius: 1,
                                color: 'primary.main',
                                '&:hover': { bgcolor: 'rgba(0,0,0,0.1)' }
                            }}
                        >
                            <KeyboardArrowRightIcon />
                        </IconButton>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
