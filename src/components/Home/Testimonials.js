'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const testimonials = [
    {
        name: 'Zain Ul Abdin',
        university: 'SMK College',
        country: 'Lithuania',
        feedback: [
            'My admission process felt smooth and fully guided.',
            'Their visa support made my move to Lithuania easy.',
        ],
    },
    {
        name: 'Muhammad Naveed',
        university: 'Vilnius Tech University',
        country: 'Lithuania',
        feedback: [
            'They supported me from shortlisting to final submission.',
            'Every query was answered quickly and clearly.',
        ],
    },
    {
        name: 'Haiqa Amjad',
        university: 'Long Island University',
        country: 'USA',
        feedback: [
            'They helped me choose the right program confidently.',
            'My application became stronger with their guidance.',
        ],
    },
    {
        name: 'Muhammad Umair',
        university: 'KSU',
        country: 'Lithuania',
        feedback: [
            'Counseling was practical and honest at every step.',
            'Documentation and embassy prep were handled professionally.',
        ],
    },
    {
        name: 'Husnain Afzal',
        university: 'Thomas More University',
        country: 'Belgium',
        feedback: [
            'Their documentation support was accurate and detailed.',
            'I felt prepared and confident throughout the process.',
        ],
    },
    {
        name: 'Muhammad Hamza Hussain',
        university: 'SMK College',
        country: 'Lithuania',
        feedback: [
            'I received clear guidance on timelines and requirements.',
            'The overall process was fast and transparent.',
        ],
    },
    {
        name: 'Muhammad Anas',
        university: 'University Canada West',
        country: 'Canada',
        feedback: [
            'My SOP and application were improved significantly.',
            'I secured admission without delays or confusion.',
        ],
    },
    {
        name: 'Muhammad Rehan Saleemi',
        university: 'Klaipeda University',
        country: 'Lithuania',
        feedback: [
            'They matched me with the right university and budget.',
            'Their support continued until I reached Lithuania.',
        ],
    },
    {
        name: 'Sardar Moazam Ali',
        university: 'University of South Wales',
        country: 'UK',
        feedback: [
            'The team guided me clearly through each admission stage.',
            'Their support made my UK journey smooth and confident.',
        ],
    },
];

export default function Testimonials() {
    const theme = useTheme();
    const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
    const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
    const cardsPerView = isMdUp ? 3 : isSmUp ? 2 : 1;

    const testimonialGroups = React.useMemo(() => {
        const groups = [];
        for (let i = 0; i < testimonials.length; i += cardsPerView) {
            groups.push(testimonials.slice(i, i + cardsPerView));
        }
        return groups;
    }, [cardsPerView]);

    const [activeGroup, setActiveGroup] = React.useState(0);
    const [isAnimating, setIsAnimating] = React.useState(true);
    const displayGroups = React.useMemo(() => {
        if (testimonialGroups.length === 0) return [];
        return [...testimonialGroups, testimonialGroups[0]];
    }, [testimonialGroups]);

    React.useEffect(() => {
        setActiveGroup(0);
        setIsAnimating(true);
    }, [cardsPerView]);

    React.useEffect(() => {
        if (testimonialGroups.length <= 1) return undefined;
        const intervalId = window.setInterval(() => {
            setIsAnimating(true);
            setActiveGroup((prev) => prev + 1);
        }, 4200);
        return () => window.clearInterval(intervalId);
    }, [testimonialGroups.length]);

    React.useEffect(() => {
        if (testimonialGroups.length <= 1) return undefined;
        if (activeGroup !== testimonialGroups.length) return undefined;

        const resetId = window.setTimeout(() => {
            setIsAnimating(false);
            setActiveGroup(0);
            window.setTimeout(() => setIsAnimating(true), 30);
        }, 520);

        return () => window.clearTimeout(resetId);
    }, [activeGroup, testimonialGroups.length]);

    const handlePrev = () => {
        setActiveGroup((prev) => (prev - 1 + testimonialGroups.length) % testimonialGroups.length);
    };

    const handleNext = () => {
        setIsAnimating(true);
        setActiveGroup((prev) => prev + 1);
    };

    return (
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
                    <Typography
                        variant="h6"
                        color="primary"
                        gutterBottom
                        sx={{ fontWeight: 700, letterSpacing: 0.8, fontSize: { xs: '0.75rem', md: '1rem' } }}
                    >
                        WHAT OUR STUDENTS SAY
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3rem' } }}
                    >
                     SUCCESS STORIES
                    </Typography>
                </Box>

                <Box sx={{ overflow: 'hidden' }}>
                    <Box
                        sx={{
                            display: 'flex',
                            transform: `translateX(-${activeGroup * 100}%)`,
                            transition: isAnimating ? 'transform 520ms ease' : 'none',
                        }}
                    >
                        {displayGroups.map((group, groupIndex) => (
                            <Box
                                key={`group-${groupIndex}`}
                                sx={{
                                    minWidth: '100%',
                                    display: 'grid',
                                    gridTemplateColumns: `repeat(${cardsPerView}, minmax(0, 1fr))`,
                                    gap: { xs: 2, md: 3 },
                                    justifyItems: 'center',
                                    pb: 1,
                                }}
                            >
                                {group.map((item, itemIndex) => {
                                    const absoluteIndex = groupIndex * cardsPerView + itemIndex;
                                    return (
                                        <Paper
                                            elevation={2}
                                            sx={{
                                                '--card-rotate': absoluteIndex % 3 === 0 ? '-1.8deg' : absoluteIndex % 3 === 2 ? '1.8deg' : '0deg',
                                                p: { xs: 2, md: 2.5 },
                                                width: '100%',
                                                maxWidth: 320,
                                                height: '100%',
                                                borderRadius: '26px',
                                                border: '1px solid',
                                                borderColor: 'divider',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: 1.2,
                                                position: 'relative',
                                                overflow: 'hidden',
                                                transform: { xs: 'none', md: 'rotate(var(--card-rotate))' },
                                                transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                                                '&::after': {
                                                    content: '""',
                                                    position: 'absolute',
                                                    right: -26,
                                                    bottom: -26,
                                                    width: 88,
                                                    height: 88,
                                                    borderRadius: '50%',
                                                    background: 'radial-gradient(circle, rgba(20,184,166,0.16) 0%, rgba(20,184,166,0) 72%)',
                                                    pointerEvents: 'none',
                                                },
                                                '&:hover': {
                                                    transform: { xs: 'translateY(-8px)', md: 'rotate(var(--card-rotate)) translateY(-8px)' },
                                                    borderColor: 'primary.main',
                                                    boxShadow: '0 14px 35px rgba(20,184,166,0.22)',
                                                },
                                            }}
                                            key={`${item.name}-${item.university}`}
                                        >
                                            <Box
                                                sx={{
                                                    width: 34,
                                                    height: 34,
                                                    borderRadius: '50%',
                                                    bgcolor: 'primary.main',
                                                    color: 'primary.contrastText',
                                                    display: 'grid',
                                                    placeItems: 'center',
                                                    mb: 0.2,
                                                }}
                                            >
                                                <FormatQuoteRoundedIcon sx={{ fontSize: 20 }} />
                                            </Box>
                                            <Typography variant="h6" color="primary" sx={{ fontWeight: 700, fontSize: { xs: '1rem', md: '1.05rem' } }}>
                                                {item.name}
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {item.university}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                                {item.country}
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 0.2, color: '#f7b32b' }}>
                                                <StarRoundedIcon sx={{ fontSize: 18 }} />
                                                <StarRoundedIcon sx={{ fontSize: 18 }} />
                                                <StarRoundedIcon sx={{ fontSize: 18 }} />
                                                <StarRoundedIcon sx={{ fontSize: 18 }} />
                                                <StarRoundedIcon sx={{ fontSize: 18 }} />
                                            </Box>
                                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                                                {item.feedback[0]}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                                                {item.feedback[1]}
                                            </Typography>
                                        </Paper>
                                    );
                                })}
                            </Box>
                        ))}
                    </Box>
                </Box>

                <Box sx={{ mt: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
                    <IconButton
                        onClick={handlePrev}
                        aria-label="Previous testimonials"
                        sx={{ border: '1px solid', borderColor: 'divider', bgcolor: 'background.default', '&:hover': { borderColor: 'primary.main' } }}
                    >
                        <ArrowBackIosNewRoundedIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary" sx={{ minWidth: 64, textAlign: 'center' }}>
                        {(activeGroup % testimonialGroups.length) + 1}/{testimonialGroups.length}
                    </Typography>
                    <IconButton
                        onClick={handleNext}
                        aria-label="Next testimonials"
                        sx={{ border: '1px solid', borderColor: 'divider', bgcolor: 'background.default', '&:hover': { borderColor: 'primary.main' } }}
                    >
                        <ArrowForwardIosRoundedIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Box>
            </Container>
        </Box>
    );
}
