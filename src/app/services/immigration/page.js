'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PublicIcon from '@mui/icons-material/Public';
import HomeIcon from '@mui/icons-material/Home';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Link from 'next/link';

const pathways = [
    { icon: <PublicIcon color="primary" fontSize="large" />, title: 'Express Entry (Canada)', desc: 'Points-based system for skilled workers targeting Canadian Permanent Residency.' },
    { icon: <HomeIcon color="primary" fontSize="large" />, title: 'Skilled Nominated Visa (Australia)', desc: 'State-sponsored pathway for professionals in demand in Australian states.' },
    { icon: <TrendingUpIcon color="primary" fontSize="large" />, title: 'Skilled Worker (UK)', desc: 'Employer-sponsored route for eligible professionals settling in the United Kingdom.' },
    { icon: <FamilyRestroomIcon color="primary" fontSize="large" />, title: 'Family Reunification', desc: 'Join your family abroad through formal sponsorship and family-based immigration.' },
];

const benefits = [
    'Right to live and work permanently in the destination country',
    'Access to public healthcare and social services',
    'Children can attend public schools',
    'Pathway to full citizenship over time',
    'Sponsor family members in the future',
    'Greater job security and career advancement',
    'Travel freedom with a powerful PR document',
];

const steps = [
    { n: 1, title: 'Eligibility Assessment', desc: 'Review your age, education, work experience, and language scores.' },
    { n: 2, title: 'Points Calculation', desc: 'Calculate your CRS score or equivalent for your target country.' },
    { n: 3, title: 'Profile Submission', desc: 'Submit to the relevant immigration pool or program.' },
    { n: 4, title: 'ITA / Nomination', desc: 'Receive an Invitation to Apply or provincial nomination.' },
    { n: 5, title: 'PR Application', desc: 'Complete full application with supporting documents.' },
    { n: 6, title: 'Approval & Landing', desc: 'Receive PR visa and prepare for your new life!' },
];

export default function Immigration() {
    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">

                {/* HERO */}
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography variant="h2" component="h1" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.7rem', sm: '2.3rem', md: '3rem' }, mb: 2 }}>
                        Immigration Services
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 750, mx: 'auto', fontSize: { xs: '0.95rem', md: '1.2rem' }, lineHeight: 1.7 }}>
                        Your trusted pathway to Permanent Residency (PR) and legal relocation to the world's most sought-after destinations.
                    </Typography>
                </Box>

                {/* PATHWAYS */}
                <Box sx={{ mb: { xs: 6, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Immigration Pathways
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {pathways.map((p, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                                    <Box sx={{ flexShrink: 0, p: 1.5, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{p.icon}</Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{p.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">{p.desc}</Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* BENEFITS & PROCESS */}
                <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: { xs: 6, md: 10 } }}>
                    <Grid item xs={12} md={5}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' }, mb: { xs: 2, md: 3 } }}>
                            Benefits of PR
                        </Typography>
                        <List dense>
                            {benefits.map((b, i) => (
                                <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}><CheckCircleIcon color="primary" fontSize="small" /></ListItemIcon>
                                    <ListItemText primary={b} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                </ListItem>
                            ))}
                        </List>
                    </Grid>
                    <Grid item xs={12} md={7}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' }, mb: { xs: 2, md: 3 } }}>
                            Our Immigration Process
                        </Typography>
                        <Grid container spacing={2}>
                            {steps.map((s, i) => (
                                <Grid item xs={6} key={i}>
                                    <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
                                        <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', mb: 1 }}>{s.n}</Box>
                                        <Typography variant="subtitle2" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{s.title}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.72rem', md: '0.8rem' } }}>{s.desc}</Typography>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                </Grid>

                {/* COUNTRIES */}
                <Box sx={{ mb: { xs: 6, md: 10 }, bgcolor: 'background.paper', p: { xs: 3, md: 5 }, borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h4" fontWeight={700} gutterBottom sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, fontSize: { xs: '1.2rem', md: '1.8rem' } }}>
                        Countries We Serve
                    </Typography>
                    <Grid container spacing={2} justifyContent="center">
                        {['Canada', 'United Kingdom', 'Lithuania'].map((c, i) => (
                            <Grid item key={i}>
                                <Paper elevation={0} sx={{ px: { xs: 2, md: 3 }, py: 1.5, borderRadius: 10, bgcolor: 'rgba(20,184,166,0.1)', border: '1px solid', borderColor: 'primary.main' }}>
                                    <Typography variant="body2" fontWeight={600} color="primary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{c}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* CTA */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: 2, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Begin Your Immigration Journey
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Talk to our immigration experts and discover your best pathway to PR today.
                    </Typography>
                    <Button component={Link} href="/contact" variant="contained" size="large"
                        sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                        Book Free Consultation
                    </Button>
                </Box>

            </Container>
        </Box>
    );
}
