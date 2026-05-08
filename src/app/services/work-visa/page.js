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
import WorkIcon from '@mui/icons-material/Work';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import Link from 'next/link';

const visaTypes = [
    { title: 'Skilled Worker Visa', desc: 'For professionals with a job offer in a skilled occupation. Covers countries like UK, Canada, Germany, Australia.' },
    { title: 'Intra-Company Transfer', desc: 'Transfer within a multinational company to work in an international branch or HQ.' },
    { title: 'Seasonal Work Visa', desc: 'Short-term work permits for agricultural, hospitality, or temporary roles.' },
    { title: 'Self-Employment / Startup Visa', desc: 'For entrepreneurs and business owners looking to establish abroad.' },
];

const requirements = [
    'Valid passport (minimum 6 months validity)',
    'Job offer letter from a licensed employer',
    'Educational qualifications & transcripts',
    'Work experience documentation',
    'Language proficiency (IELTS/equivalent for English-speaking countries)',
    'Police clearance certificate',
    'Medical certificate (if required by destination)',
    'Financial proof of sustainability',
];

const steps = [
    { n: 1, title: 'Eligibility Check', desc: 'Assess your profile, skills, and target destination.' },
    { n: 2, title: 'Job Offer Support', desc: 'Guidance on finding legitimate employers and offers.' },
    { n: 3, title: 'Document Prep', desc: 'Attestation, translation, and verification of all docs.' },
    { n: 4, title: 'Visa Application', desc: 'Complete and accurate filing with the embassy/online.' },
    { n: 5, title: 'Approval & Travel', desc: 'Interview coaching, final checks, and departure prep.' },
];

export default function WorkVisa() {
    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">

                {/* HERO */}
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography variant="h2" component="h1" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.7rem', sm: '2.3rem', md: '3rem' }, mb: 2 }}>
                        Work Visa Services
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 750, mx: 'auto', fontSize: { xs: '0.95rem', md: '1.2rem' }, lineHeight: 1.7 }}>
                        Expert consultancy for international employment permits — helping skilled professionals secure work opportunities in top global destinations.
                    </Typography>
                </Box>

                {/* VISA TYPES */}
                <Box sx={{ mb: { xs: 6, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Types of Work Visas We Handle
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {visaTypes.map((v, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                                    <Box sx={{ flexShrink: 0, p: 1.5, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>
                                        <WorkIcon color="primary" fontSize="large" />
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{v.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">{v.desc}</Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* REQUIREMENTS & PROCESS */}
                <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: { xs: 6, md: 10 } }}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' }, mb: { xs: 2, md: 3 } }}>
                            General Requirements
                        </Typography>
                        <List dense>
                            {requirements.map((r, i) => (
                                <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}><CheckCircleIcon color="primary" fontSize="small" /></ListItemIcon>
                                    <ListItemText primary={r} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                </ListItem>
                            ))}
                        </List>
                        <Box sx={{ mt: 2, p: { xs: 1.5, md: 2 }, bgcolor: 'rgba(20,184,166,0.1)', borderRadius: 2, borderLeft: '4px solid', borderColor: 'primary.main' }}>
                            <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                <strong>Note:</strong> Requirements vary by destination country. Our consultants will guide you with a tailored checklist.
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' }, mb: { xs: 2, md: 3 } }}>
                            Our Process
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {steps.map((s, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                                    <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>{s.n}</Box>
                                    <Box>
                                        <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: { xs: '0.875rem', md: '0.95rem' } }}>{s.title}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{s.desc}</Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Grid>
                </Grid>

                {/* CTA */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: 2, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Start Your Work Visa Journey
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Let our experts assess your eligibility and guide you through every step.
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
