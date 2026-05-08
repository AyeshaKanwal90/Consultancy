'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { NAV_LINKS } from '@/constants/navigation';

// Map destination names to their image filenames in public/images
const destinationImages = {
    'Canada': '/images/Canada.jpg',
    'United Kingdom': '/images/UK.jpg',
    'United States of America': '/images/USA.jpg',
    'Australia': '/images/Australia.jpg',
    'New Zealand': '/images/New Zealand.jpg',
    'Kyrgyzstan': '/images/Kyrgyzstan.jpg',
    'Northern Cyprus': '/images/Cyprus.jpg',
    'Turkey': '/images/Turkey.jpg',
    'Belgium': '/images/Belgium.jpg',
    'France': '/images/France.jpg',
    'Germany': '/images/Germany.jpg',
    'Lithuania': '/images/Lithuania.jpg',
    'Finland': '/images/Finland.jpg',
    'Sweden': '/images/Sweden.jpg',
    'Ireland': '/images/Ireland.jpg',
    'Malta': '/images/Malta.jpg',
    'Netherlands': '/images/Netherlands.jpg',
};

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import IconButton from '@mui/material/IconButton';
import { useMobileCarousel } from '@/hooks/useMobileCarousel';

export default function FeaturedDestinations() {
    const [visibleCount, setVisibleCount] = React.useState(12);

    // Flatten and process destinations from NAV_LINKS
    const allDestinations = React.useMemo(() => {
        const destLink = NAV_LINKS.find(link => link.name === 'Destinations');
        if (!destLink || !destLink.dropdownData) return [];

        const { majorHubs, others, eu } = destLink.dropdownData;

        return [
            ...majorHubs.map(d => ({ ...d, })),
            ...others.map(d => ({ ...d })),
            ...eu.map(d => ({ ...d, }))
        ];
    }, []);

    const handleLoadMore = () => {
        setVisibleCount(prev => Math.min(prev + 6, allDestinations.length));
    };

    const displayedDestinations = allDestinations.slice(0, visibleCount);

    // Mobile Carousel Logic
    const {
        currentSlide,
        isPlaying,
        scrollContainerRef,
        handleScroll,
        handleNext,
        handlePrev,
        togglePlay
    } = useMobileCarousel(displayedDestinations.length, true, 3000);

    return (
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
                    <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 600, letterSpacing: 1, fontSize: { xs: '0.7rem', md: '1.25rem' } }}>
                        GO GLOBAL
                    </Typography>
                    <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.75rem' } }}>
                        Featured Destinations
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
                        pb: { xs: 2, md: 0 }, // Add padding bottom for scrollbar space if needed
                        '::-webkit-scrollbar': { display: 'none' }, // Hide scrollbar for cleaner look
                        scrollbarWidth: 'none', // Firefox
                        msOverflowStyle: 'none', // IE/Edge
                        scrollSnapType: { xs: 'x mandatory', md: 'none' },
                        scrollBehavior: 'smooth'
                    }}
                >
                    {displayedDestinations.map((dest) => (
                        <Grid item xs={10} sm={6} md={3} key={dest.name} sx={{
                            minWidth: { xs: '85vw', sm: '350px', md: 'auto' }, // Force width on mobile
                            scrollSnapAlign: 'center',
                        }}>
                            <Card sx={{
                                height: 350, // Fixed height for consistency
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                borderRadius: 2,
                                overflow: 'hidden',
                                cursor: 'pointer',
                                '&:hover .overlay': {
                                    opacity: 1
                                },
                                '&:hover .card-image': {
                                    transform: 'scale(1.1)'
                                }
                            }}>
                                <CardMedia
                                    className="card-image"
                                    sx={{
                                        height: '100%',
                                        width: '100%',
                                        bgcolor: 'grey.300',
                                        backgroundImage: `url("${destinationImages[dest.name] || destinationImages['Canada']}")`, // Fallback with quotes for spaces
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        transition: 'transform 0.5s ease'
                                    }}
                                />
                                {/* Dark Gradient Overlay at Bottom for Text Readability */}
                                <Box sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    p: 3,
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)',
                                    zIndex: 1
                                }}>
                                    <Typography variant="h6" color="white" sx={{ fontWeight: 700, mb: 0.5 }}>
                                        {dest.name}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
                                        {dest.region}
                                    </Typography>
                                </Box>

                                {/* Hover Overlay with Button */}
                                <Box className="overlay" sx={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    bgcolor: 'rgba(20, 184, 166, 0.9)', // Primary color with opacity
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexDirection: 'column',
                                    zIndex: 2
                                }}>
                                    <Button
                                        variant="outlined"
                                        color="inherit"
                                        component={Link}
                                        href={dest.href}
                                        sx={{
                                            color: 'white',
                                            borderColor: 'white',
                                            borderWidth: 2,
                                            px: 4,
                                            py: 1,
                                            '&:hover': {
                                                borderColor: 'white',
                                                bgcolor: 'rgba(255,255,255,0.1)'
                                            }
                                        }}
                                    >
                                        Explore
                                    </Button>
                                </Box>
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
                            bgcolor: 'rgba(255,255,255,0.1)',
                            borderRadius: 1,
                            color: 'white',
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
                        }}
                    >
                        {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
                    </IconButton>

                    {/* Navigation Buttons and Counter */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <IconButton
                            onClick={handlePrev}
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.1)',
                                borderRadius: 1,
                                color: 'white',
                                '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
                            }}
                        >
                            <KeyboardArrowLeftIcon />
                        </IconButton>

                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, minWidth: 40, textAlign: 'center' }}>
                            {currentSlide + 1} / {displayedDestinations.length}
                        </Typography>

                        <IconButton
                            onClick={handleNext}
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.1)',
                                borderRadius: 1,
                                color: 'white',
                                '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
                            }}
                        >
                            <KeyboardArrowRightIcon />
                        </IconButton>
                    </Box>
                </Box>

                {visibleCount < allDestinations.length && (
                    <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 8 } }}>
                        <Button
                            variant="outlined"
                            size="large"
                            onClick={handleLoadMore}
                            sx={{
                                borderRadius: 50,
                                px: { xs: 4, md: 6 },
                                py: 1.5,
                                textTransform: 'none',
                                fontSize: { xs: '0.9rem', md: '1.1rem' }
                            }}
                        >
                            Load More Destinations
                        </Button>
                    </Box>
                )}
            </Container>
        </Box>
    );
}
