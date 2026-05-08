'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import PeopleIcon from '@mui/icons-material/People';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import HandshakeIcon from '@mui/icons-material/Handshake';

export default function AboutUs() {
    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">

                {/* 🟦 PAGE HEADER */}
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{
                            fontWeight: 700,
                            color: 'primary.main',
                            fontSize: { xs: '1.8rem', sm: '2.4rem', md: '3rem' },
                            mb: 2,
                        }}
                    >
                        About Hifan Global
                    </Typography>
                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{
                            maxWidth: 700,
                            mx: 'auto',
                            fontSize: { xs: '0.95rem', md: '1.25rem' },
                            lineHeight: 1.7,
                        }}
                    >
                        Building careers, not just files — a consultancy that truly puts students first.
                    </Typography>
                </Box>

                {/* 🟦 OUR STORY */}
                <Box sx={{ mb: { xs: 6, md: 10 } }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 700,
                            mb: { xs: 2, md: 4 },
                            fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' },
                        }}
                    >
                        Our Story
                    </Typography>
                    <Grid container spacing={{ xs: 3, md: 6 }} alignItems="center">
                        <Grid item xs={12} md={7}>
                            <Typography
                                variant="body1"
                                paragraph
                                sx={{
                                    fontSize: { xs: '0.95rem', md: '1.1rem' },
                                    lineHeight: 1.9,
                                    textAlign: 'justify',
                                }}
                            >
                                Founded in 2021 by <strong>Affaan Amir</strong>, <strong>Ahsan Khalid</strong>, and <strong>Hamza Iftikhar</strong>, Hifan Global Consultants emerged as an ethical alternative in the educational consultancy space. We recognized the need for transparent, student-focused guidance in the journey toward global education.
                            </Typography>
                            <Typography
                                variant="body1"
                                paragraph
                                sx={{
                                    fontSize: { xs: '0.95rem', md: '1.1rem' },
                                    lineHeight: 1.9,
                                    textAlign: 'justify',
                                }}
                            >
                                Our mission is simple: to build careers, not just files. We focus on understanding each student's unique profile and aspirations to match them with the best-suited international opportunities. Our commitment to ethical practices and long-term student success sets us apart in the industry.
                            </Typography>
                        </Grid>
                        <Grid item xs={12} md={5}>
                            <Grid container spacing={2}>
                                {[
                                    { icon: <PeopleIcon color="primary" fontSize="large" />, label: 'Student-First Philosophy' },
                                    { icon: <EmojiObjectsIcon color="primary" fontSize="large" />, label: 'Innovative Guidance' },
                                    { icon: <HandshakeIcon color="primary" fontSize="large" />, label: 'Ethical Practices' },
                                ].map((item, i) => (
                                    <Grid item xs={12} key={i}>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: { xs: 2, md: 2.5 },
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 2,
                                                bgcolor: 'rgba(20, 184, 166, 0.07)',
                                                borderRadius: 2,
                                            }}
                                        >
                                            {item.icon}
                                            <Typography fontWeight={600} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>
                                                {item.label}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>

                <Divider sx={{ mb: { xs: 6, md: 10 }, borderColor: 'rgba(20,184,166,0.2)' }} />

                {/* 🟦 MESSAGE FROM OUR CEO */}
                <Box sx={{ mb: { xs: 6, md: 10 }, maxWidth: 860, mx: 'auto' }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 700,
                            mb: { xs: 3, md: 5 },
                            textAlign: 'center',
                            fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' },
                        }}
                    >
                        Message from Our CEO
                    </Typography>

                    <Paper
                        elevation={0}
                        sx={{
                            p: { xs: 3, md: 5 },
                            bgcolor: 'background.paper',
                            borderRadius: 3,
                            border: '1px solid',
                            borderColor: 'divider',
                            position: 'relative',
                        }}
                    >
                        <FormatQuoteIcon
                            sx={{
                                fontSize: { xs: 40, md: 56 },
                                color: 'primary.main',
                                opacity: 0.2,
                                position: 'absolute',
                                top: { xs: 12, md: 20 },
                                left: { xs: 12, md: 24 },
                            }}
                        />
                        <Box sx={{ pt: { xs: 3, md: 4 } }}>
                            <Typography
                                variant="body1"
                                paragraph
                                sx={{
                                    fontSize: { xs: '0.95rem', md: '1.1rem' },
                                    lineHeight: 1.9,
                                    textAlign: 'justify',
                                    fontStyle: 'italic',
                                }}
                            >
                                "When we started Hifan in 2021, our vision was clear: to create an educational consultancy that truly puts students first. Too often, students are treated as files to be processed rather than individuals with dreams and potential.
                            </Typography>
                            <Typography
                                variant="body1"
                                paragraph
                                sx={{
                                    fontSize: { xs: '0.95rem', md: '1.1rem' },
                                    lineHeight: 1.9,
                                    textAlign: 'justify',
                                    fontStyle: 'italic',
                                }}
                            >
                                At Hifan, we believe in ethical consulting that prioritizes your success over our profit. Our approach is to understand your goals, strengths, and aspirations to guide you toward the opportunities that truly align with your future."
                            </Typography>
                            <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={700}
                                    color="primary"
                                    sx={{ fontSize: { xs: '0.95rem', md: '1rem' } }}
                                >
                                    Affaan Amir
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    CEO &amp; Founder, Hifan Global Consultants
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Box>

                {/* 🟦 FOUNDING TEAM */}
                <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 700,
                            mb: { xs: 3, md: 5 },
                            fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' },
                        }}
                    >
                        Our Founding Team
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 4 }} justifyContent="center">
                        {[
                            { name: 'Affaan Amir', role: 'CEO & Founder' },
                            { name: 'Ahsan Khalid', role: 'Co-Founder' },
                            { name: 'Hamza Iftikhar', role: 'Co-Founder' },
                        ].map((member, i) => (
                            <Grid item xs={12} sm={4} key={i}>
                                <Paper
                                    elevation={2}
                                    sx={{
                                        p: { xs: 2.5, md: 4 },
                                        borderRadius: 3,
                                        transition: '0.3s',
                                        '&:hover': { transform: 'translateY(-5px)', boxShadow: 4 },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: { xs: 56, md: 72 },
                                            height: { xs: 56, md: 72 },
                                            borderRadius: '50%',
                                            bgcolor: 'primary.main',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            mx: 'auto',
                                            mb: 2,
                                        }}
                                    >
                                        <Typography
                                            variant="h5"
                                            fontWeight={700}
                                            color="white"
                                            sx={{ fontSize: { xs: '1.2rem', md: '1.5rem' } }}
                                        >
                                            {member.name.charAt(0)}
                                        </Typography>
                                    </Box>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                                        {member.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                        {member.role}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

            </Container>
        </Box>
    );
}
