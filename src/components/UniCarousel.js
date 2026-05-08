'use client';
import React, { useState, useRef, useEffect } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

/**
 * UniCarousel — reusable horizontally-scrolling university card carousel.
 * Props:
 *   universities: Array<{ name: string, badge: string, note: string }>
 *   autoInterval?: number   (ms between auto-scrolls, default 2500)
 */
export default function UniCarousel({ universities = [], autoInterval = 2500 }) {
    const [activeIdx, setActiveIdx] = useState(null);
    const scrollRef = useRef(null);
    const isPaused = useRef(false);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el || universities.length <= 1) return;
        const timer = setInterval(() => {
            if (isPaused.current) return;
            const card = el.children[0];
            const gap = 16; // Keep aligned with card spacing on all screens
            const cardWidth = (card?.offsetWidth ?? 280) + gap;
            const maxScroll = el.scrollWidth - el.clientWidth;
            if (el.scrollLeft >= maxScroll - 4) {
                el.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                el.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        }, autoInterval);
        return () => clearInterval(timer);
    }, [autoInterval, universities.length]);

    const scroll = (dir) => {
        const el = scrollRef.current;
        if (!el) return;
        const card = el.children[0];
        const gap = 16;
        const cardWidth = (card?.offsetWidth ?? 280) + gap;
        el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
    };

    return (
        <Box>
            {/* Cards */}
            <Box
                ref={scrollRef}
                onMouseEnter={() => { isPaused.current = true; }}
                onMouseLeave={() => { isPaused.current = false; }}
                onTouchStart={() => { isPaused.current = true; }}
                onTouchEnd={() => { isPaused.current = false; }}
                onFocusCapture={() => { isPaused.current = true; }}
                onBlurCapture={() => { isPaused.current = false; }}
                sx={{
                    display: 'flex',
                    gap: { xs: 2, md: 2.5 },
                    overflowX: 'auto',
                    scrollSnapType: 'x mandatory',
                    scrollBehavior: 'smooth',
                    WebkitOverflowScrolling: 'touch',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': { display: 'none' },
                    pb: 1,
                }}
            >
                {universities.map((uni, i) => (
                    <Box
                        key={i}
                        onClick={() => setActiveIdx(i === activeIdx ? null : i)}
                        sx={{
                            minWidth: { xs: '75vw', sm: 260, md: 280 },
                            scrollSnapAlign: 'start',
                            flexShrink: 0,
                            cursor: 'pointer',
                            transition: 'transform 0.3s ease',
                            transform: activeIdx === i ? 'scale(1.03)' : 'scale(1)',
                            '&:hover': { transform: 'scale(1.03)' },
                        }}
                    >
                        <Paper
                            elevation={activeIdx === i ? 6 : 0}
                            sx={{
                                p: { xs: 2, md: 2.5 },
                                height: '100%',
                                borderRadius: { xs: 2, md: 3 },
                                border: '2px solid',
                                borderColor: activeIdx === i ? 'primary.main' : 'divider',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 1,
                                bgcolor: activeIdx === i ? 'rgba(20,184,166,0.06)' : 'background.paper',
                                boxShadow: activeIdx === i ? '0 6px 20px rgba(20,184,166,0.2)' : 'none',
                                transition: 'border-color 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease',
                                '&:hover': {
                                    borderColor: 'primary.main',
                                    boxShadow: '0 6px 20px rgba(20,184,166,0.18)',
                                    bgcolor: 'rgba(20,184,166,0.04)',
                                },
                            }}
                        >
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                                <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.82rem', md: '0.92rem' } }}>
                                    {uni.name}
                                </Typography>
                                {uni.badge && (
                                    <Chip label={uni.badge} size="small" color="primary" sx={{ fontSize: '0.58rem', height: 20, flexShrink: 0 }} />
                                )}
                            </Box>
                            {uni.note && (
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.73rem', md: '0.8rem' } }}>
                                    {uni.note}
                                </Typography>
                            )}
                        </Paper>
                    </Box>
                ))}
            </Box>

            {/* Arrows */}
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 2 }}>
                <IconButton
                    onClick={() => scroll(-1)}
                    size="small"
                    sx={{
                        bgcolor: 'rgba(20,184,166,0.1)',
                        border: '1px solid',
                        borderColor: 'primary.main',
                        '&:hover': { bgcolor: 'primary.main', color: 'white' },
                    }}
                >
                    <ArrowBackIosNewIcon fontSize="small" />
                </IconButton>
                <IconButton
                    onClick={() => scroll(1)}
                    size="small"
                    sx={{
                        bgcolor: 'rgba(20,184,166,0.1)',
                        border: '1px solid',
                        borderColor: 'primary.main',
                        '&:hover': { bgcolor: 'primary.main', color: 'white' },
                    }}
                >
                    <ArrowForwardIosIcon fontSize="small" />
                </IconButton>
            </Box>
        </Box>
    );
}
