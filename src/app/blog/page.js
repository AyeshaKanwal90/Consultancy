'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Link from 'next/link';
import Image from 'next/image';

const categories = ['All', 'Visa Updates', 'Scholarships', 'Student Success Stories', 'Guides & Tips', 'Events'];

const articles = [
    {
        id: 1,
        title: 'UK Student Visa Policy Update for Fall 2026',
        excerpt: 'A complete breakdown of the latest UK student visa changes, document checks, and timeline tips for smoother submissions.',
        category: 'Visa Updates',
        date: 'May 06, 2026',
        image: '/images/UK.jpg',
    },
    {
        id: 2,
        title: 'Scholarship Alert: Top Fully and Partially Funded Options',
        excerpt: 'Updated list of scholarship opportunities for upcoming intakes, including key eligibility criteria and deadlines.',
        category: 'Scholarships',
        date: 'May 04, 2026',
        image: '/images/Canada.jpg',
    },
    {
        id: 3,
        title: 'Student Success Story: Admission and Visa in 60 Days',
        excerpt: 'See how one student moved from profile assessment to visa approval with proper planning and document alignment.',
        category: 'Student Success Stories',
        date: 'May 01, 2026',
        image: '/images/Australia.jpg',
    },
    {
        id: 4,
        title: 'How to Write a Winning SOP for Study Abroad',
        excerpt: 'A practical SOP structure with mistakes to avoid and what visa officers and universities expect to read.',
        category: 'Guides & Tips',
        date: 'Apr 28, 2026',
        image: '/images/Assessment.jpg',
    },
    {
        id: 5,
        title: 'Upcoming Free Counseling Seminar: Register Now',
        excerpt: 'Join our upcoming event to get one-on-one guidance on country selection, budget planning, and visa strategy.',
        category: 'Events',
        date: 'Apr 25, 2026',
        image: '/images/Admission.jpg',
    },
    {
        id: 6,
        title: 'Canada Financial Proof Requirements Explained',
        excerpt: 'Understand how much funding you need, acceptable sources of funds, and common documentation errors.',
        category: 'Visa Updates',
        date: 'Apr 23, 2026',
        image: '/images/Canada.jpg',
    },
    {
        id: 7,
        title: 'Top Scholarship Tips That Increase Approval Chances',
        excerpt: 'Simple but effective ways to improve your scholarship profile before submitting applications.',
        category: 'Scholarships',
        date: 'Apr 20, 2026',
        image: '/images/Finland.jpg',
    },
    {
        id: 8,
        title: 'Course Selection Guide for Better Career Outcomes',
        excerpt: 'Learn how to choose a study program aligned with your background, career goals, and long-term opportunities.',
        category: 'Guides & Tips',
        date: 'Apr 18, 2026',
        image: '/images/Matching.jpg',
    },
    {
        id: 9,
        title: 'Success Story: Scholarship + Offer Letter in First Attempt',
        excerpt: 'A profile-focused strategy helped this applicant secure both admission and scholarship quickly.',
        category: 'Student Success Stories',
        date: 'Apr 15, 2026',
        image: '/images/USA.jpg',
    },
];

function ArticleCard({ article }) {
    return (
        <Card
            className="card-lift"
            sx={{
                height: '100%',
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
            }}
        >
            <Box sx={{ position: 'relative', height: 190 }}>
                <Image src={article.image} alt={article.title} fill style={{ objectFit: 'cover' }} />
            </Box>
            <CardContent sx={{ pb: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1} sx={{ mb: 1.2 }}>
                    <Chip label={article.category} size="small" color="primary" variant="outlined" sx={{ fontWeight: 600 }} />
                    <Typography variant="caption" color="text.secondary">
                        {article.date}
                    </Typography>
                </Stack>
                <Typography variant="h6" sx={{ fontWeight: 700, fontSize: { xs: '1rem', md: '1.08rem' }, mb: 1 }}>
                    {article.title}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        lineHeight: 1.7,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {article.excerpt}
                </Typography>
            </CardContent>
            <CardActions sx={{ px: 2, pb: 2, mt: 'auto' }}>
                <Button component={Link} href="/contact" variant="text" color="primary" sx={{ fontWeight: 700, textTransform: 'none' }}>
                    Read More
                </Button>
            </CardActions>
        </Card>
    );
}

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = React.useState('All');
    const [visibleCount, setVisibleCount] = React.useState(6);

    const featuredPost = articles[0];
    const filteredArticles = React.useMemo(() => {
        if (activeCategory === 'All') return articles;
        return articles.filter((article) => article.category === activeCategory);
    }, [activeCategory]);

    const visibleArticles = filteredArticles.slice(0, visibleCount);
    const canLoadMore = visibleCount < filteredArticles.length;

    React.useEffect(() => {
        setVisibleCount(6);
    }, [activeCategory]);

    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 7 } }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{
                            fontWeight: 700,
                            color: 'primary.main',
                            fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3rem' },
                            mb: 2,
                        }}
                    >
                        Latest News, Scholarship Alerts & Study Abroad Guides
                    </Typography>
                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{
                            maxWidth: 860,
                            mx: 'auto',
                            fontSize: { xs: '0.95rem', md: '1.1rem' },
                            lineHeight: 1.8,
                            mb: 3,
                        }}
                    >
                        Stay updated with visa rules, deadlines, and expert tips.
                    </Typography>
                    <Button
                        component={Link}
                        href="/contact"
                        variant="contained"
                        className="btn-glow"
                        sx={{
                            px: { xs: 2.8, md: 3.8 },
                            py: { xs: 1, md: 1.2 },
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                        }}
                    >
                        Book Free Counseling
                    </Button>
                </Box>

                <Paper
                    elevation={0}
                    sx={{
                        mb: { xs: 4, md: 6 },
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        overflow: 'hidden',
                    }}
                >
                    <Grid container>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ position: 'relative', height: { xs: 220, md: '100%' }, minHeight: { md: 300 } }}>
                                <Image src={featuredPost.image} alt={featuredPost.title} fill style={{ objectFit: 'cover' }} />
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ p: { xs: 2.5, md: 4 }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <Chip label={featuredPost.category} color="primary" size="small" variant="outlined" sx={{ alignSelf: 'flex-start', mb: 1.4, fontWeight: 600 }} />
                                <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                                    {featuredPost.date}
                                </Typography>
                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 800,
                                        color: 'primary.main',
                                        fontSize: { xs: '1.25rem', md: '1.8rem' },
                                        mb: 1.5,
                                    }}
                                >
                                    {featuredPost.title}
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 2.3 }}>
                                    {featuredPost.excerpt}
                                </Typography>
                                <Button component={Link} href="/contact" variant="contained" sx={{ width: 'fit-content', textTransform: 'none', fontWeight: 700 }}>
                                    Read More
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>

                <Stack direction="row" spacing={1.2} sx={{ mb: { xs: 3, md: 4 }, flexWrap: 'wrap', rowGap: 1 }}>
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={activeCategory === category ? 'contained' : 'outlined'}
                            onClick={() => setActiveCategory(category)}
                            sx={{
                                textTransform: 'none',
                                borderRadius: 8,
                                fontWeight: 600,
                                px: 1.8,
                                py: 0.55,
                            }}
                        >
                            {category}
                        </Button>
                    ))}
                </Stack>

                <Grid container spacing={{ xs: 2, md: 3 }}>
                    {visibleArticles.map((article) => (
                        <Grid item xs={12} sm={6} md={4} key={article.id}>
                            <ArticleCard article={article} />
                        </Grid>
                    ))}
                </Grid>

                {canLoadMore && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 3, md: 4 } }}>
                        <Button
                            variant="outlined"
                            onClick={() => setVisibleCount((prev) => prev + 3)}
                            sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 700, px: 3 }}
                        >
                            Load More
                        </Button>
                    </Box>
                )}

                <Paper
                    elevation={0}
                    sx={{
                        mt: { xs: 5, md: 8 },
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
                            fontSize: { xs: '1.3rem', sm: '1.55rem', md: '2rem' },
                            mb: 1.2,
                        }}
                    >
                        Not sure where to start?
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.92)', fontSize: { xs: '0.92rem', md: '1rem' }, mb: 2.5 }}>
                        Get personalized support from our expert counselors for admissions, scholarships, and visa planning.
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.4} justifyContent="center">
                        <Button
                            component={Link}
                            href="/contact"
                            variant="contained"
                            sx={{
                                bgcolor: 'white',
                                color: 'primary.main',
                                textTransform: 'none',
                                fontWeight: 700,
                                '&:hover': { bgcolor: 'grey.100' },
                            }}
                        >
                            Check Eligibility
                        </Button>
                        <Button
                            component={Link}
                            href="/contact"
                            variant="outlined"
                            sx={{
                                borderColor: 'white',
                                color: 'white',
                                textTransform: 'none',
                                fontWeight: 700,
                                '&:hover': {
                                    borderColor: 'white',
                                    bgcolor: 'rgba(255,255,255,0.1)',
                                },
                            }}
                        >
                            Contact Counselor
                        </Button>
                    </Stack>
                </Paper>
            </Container>
        </Box>
    );
}
