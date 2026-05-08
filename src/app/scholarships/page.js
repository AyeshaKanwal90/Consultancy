'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Link from 'next/link';

const scholarshipData = [
    {
        country: 'United Kingdom',
        icon: '🇬🇧',
        highlight: 'High scholarship visibility at top universities',
        points: [
            'University automatic merit scholarships (offered by most universities upon admission)',
            'International student scholarships (typically £2,000–£10,000)',
            'Country-based scholarships (for Pakistani and other international students)',
        ],
    },
    {
        country: 'Germany',
        icon: '🇩🇪',
        highlight: 'A top low-cost study destination in Europe',
        points: [
            'Tuition-free education at public universities (students only pay semester fees)',
            'Limited partial university grants',
        ],
    },
    {
        country: 'France',
        icon: '🇫🇷',
        highlight: 'Affordable public education with added support options',
        points: [
            'Subsidized public university tuition',
            'University-level partial scholarships',
        ],
    },
    {
        country: 'Netherlands',
        icon: '🇳🇱',
        highlight: 'Strong scholarship ecosystem for international students',
        points: [
            'Holland Scholarship (approximately €5,000, widely available)',
            'University partial scholarships for international students',
        ],
    },
    {
        country: 'Sweden',
        icon: '🇸🇪',
        highlight: 'Selective but valuable tuition support opportunities',
        points: [
            'Limited university tuition scholarships (partial, not guaranteed)',
        ],
    },
    {
        country: 'Finland',
        icon: '🇫🇮',
        highlight: 'One of the strongest tuition waiver systems',
        points: [
            'University tuition scholarships (50%–100%, commonly offered based on admission)',
        ],
    },
    {
        country: 'Ireland',
        icon: '🇮🇪',
        highlight: 'Excellent merit support in leading universities',
        points: [
            'University merit-based scholarships (€2,000–€5,000 typical)',
        ],
    },
    {
        country: 'Belgium',
        icon: '🇧🇪',
        highlight: 'Niche opportunities with European funding pathways',
        points: [
            'Limited availability of university scholarships',
            'Some Erasmus-related funding',
        ],
    },
    {
        country: 'Lithuania',
        icon: '🇱🇹',
        highlight: 'Budget-friendly option with government support',
        points: [
            'Government scholarships (moderate accessibility)',
            'Low tuition fees combined with partial funding',
        ],
    },
    {
        country: 'Malta',
        icon: '🇲🇹',
        highlight: 'Compact destination with practical fee relief options',
        points: [
            'University scholarships and tuition discounts',
            'Government partial funding schemes',
        ],
    },
    {
        country: 'Canada',
        icon: '🇨🇦',
        highlight: 'Frequent entrance awards at colleges and universities',
        points: [
            'College/university entrance scholarships (CAD 1,000–5,000 typical)',
        ],
    },
    {
        country: 'Australia',
        icon: '🇦🇺',
        highlight: 'Strong automatic scholarship culture for new admits',
        points: [
            'Automatic university scholarships (AUD 5,000–15,000 common)',
        ],
    },
    {
        country: 'New Zealand',
        icon: '🇳🇿',
        highlight: 'Consistent support across many institutions',
        points: [
            'University scholarships (partial tuition support)',
        ],
    },
];

export default function ScholarshipsPage() {
    const rotatingWords = ['Merit-based', 'Need-based', '25% Support'];
    const [activeWordIndex, setActiveWordIndex] = React.useState(0);

    React.useEffect(() => {
        const intervalId = window.setInterval(() => {
            setActiveWordIndex((prevIndex) => (prevIndex + 1) % rotatingWords.length);
        }, 1800);

        return () => window.clearInterval(intervalId);
    }, [rotatingWords.length]);

    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{
                            fontWeight: 700,
                            color: 'primary.main',
                            fontSize: { xs: '1.7rem', sm: '2.3rem', md: '3rem' },
                            mb: 2,
                        }}
                    >
                        Scholarships & Funding Opportunities
                    </Typography>
                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{
                            maxWidth: 860,
                            mx: 'auto',
                            fontSize: { xs: '0.95rem', md: '1.15rem' },
                            lineHeight: 1.8,
                        }}
                    >
                        Real opportunities for students and families looking to reduce study costs abroad. Explore country-wise scholarship options, from automatic merit awards to government-backed funding.
                    </Typography>
                </Box>

                <Paper
                    elevation={0}
                    sx={{
                        mb: { xs: 4, md: 6 },
                        p: { xs: 2.6, md: 4.2 },
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'primary.dark',
                        bgcolor: 'primary.main',
                        color: 'white',
                        textAlign: 'center',
                        boxShadow: '0 16px 36px rgba(20,184,166,0.35)',
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.3rem', sm: '1.6rem', md: '2rem' },
                            lineHeight: 1.45,
                        }}
                    >
                        Unlock your future with Hifan Global Scholarships
                    </Typography>

                    <Box
                        sx={{
                            mt: 1.8,
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'center',
                            columnGap: 1,
                            rowGap: 0.8,
                        }}
                    >
                        {rotatingWords.map((word, index) => (
                            <React.Fragment key={word}>
                                <Box
                                    sx={{
                                        px: { xs: 1.25, md: 1.6 },
                                        py: 0.5,
                                        borderRadius: 10,
                                        fontWeight: 800,
                                        fontSize: { xs: '0.86rem', md: '0.98rem' },
                                        letterSpacing: 0.2,
                                        border: '1px solid',
                                        borderColor: index === activeWordIndex ? 'white' : 'rgba(255,255,255,0.45)',
                                        bgcolor: index === activeWordIndex ? 'white' : 'transparent',
                                        color: index === activeWordIndex ? 'primary.main' : 'white',
                                        transform: index === activeWordIndex ? 'scale(1.06)' : 'scale(1)',
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    {word}
                                </Box>
                                {index < rotatingWords.length - 1 && (
                                    <Typography sx={{ fontWeight: 800, opacity: 0.9 }}>→</Typography>
                                )}
                            </React.Fragment>
                        ))}
                    </Box>

                    <Typography
                        sx={{
                            mt: 1.4,
                            color: 'rgba(255,255,255,0.92)',
                            fontSize: { xs: '0.92rem', md: '1rem' },
                            lineHeight: 1.8,
                            maxWidth: 860,
                            mx: 'auto',
                        }}
                    >
                        Merit and need-based opportunities with up to 25% tuition fee support from our trusted NGO partners.
                    </Typography>
                    <Button
                        component={Link}
                        href="/contact"
                        variant="contained"
                        className="btn-glow"
                        sx={{
                            mt: 2.5,
                            px: { xs: 3.2, md: 4.2 },
                            py: { xs: 1, md: 1.2 },
                            fontSize: { xs: '0.9rem', md: '1rem' },
                            fontWeight: 700,
                            borderRadius: 2,
                            textTransform: 'none',
                            bgcolor: 'white',
                            color: 'primary.main',
                            '&:hover': {
                                bgcolor: 'grey.100',
                            },
                        }}
                    >
                        Contact Us
                    </Button>
                </Paper>

                <Grid container spacing={{ xs: 2, md: 3 }}>
                    {scholarshipData.map((item) => (
                        <Grid item xs={12} sm={6} md={4} key={item.country}>
                            <Paper
                                elevation={2}
                                className="card-lift"
                                sx={{
                                    p: { xs: 2.2, md: 2.8 },
                                    height: '100%',
                                    borderRadius: 3,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1.4,
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                                    '&:hover': {
                                        
                                        transform: 'translateY(-8px)',
                                        borderColor: 'primary.main',
                                        boxShadow: '0 14px 35px rgba(20,184,166,0.22)',
                                    },
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                                    <Box
                                        sx={{
                                            width: 42,
                                            height: 42,
                                            borderRadius: '50%',
                                            display: 'grid',
                                            placeItems: 'center',
                                            bgcolor: 'rgba(20,184,166,0.12)',
                                            border: '1px solid rgba(20,184,166,0.35)',
                                            fontSize: '1.2rem',
                                            lineHeight: 1,
                                        }}
                                    >
                                        {item.icon}
                                    </Box>
                                    <Typography variant="h6" color="primary" sx={{ fontWeight: 700, fontSize: { xs: '1rem', md: '1.1rem' } }}>
                                        {item.country}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                    {item.highlight}
                                </Typography>
                                <Stack spacing={0.9}>
                                    {item.points.map((point) => (
                                        <Box key={point} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                                            <CheckCircleIcon sx={{ fontSize: 18, color: 'primary.main', mt: '2px' }} />
                                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                                                {point}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
