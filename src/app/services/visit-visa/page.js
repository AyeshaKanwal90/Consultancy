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
import FlightIcon from '@mui/icons-material/Flight';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import Link from 'next/link';

const visaTypes = [
    { icon: <BeachAccessIcon color="primary" fontSize="large" />, title: 'Tourist Visa', desc: 'Travel for leisure, sightseeing, and vacation purposes to top global destinations.' },
    { icon: <FamilyRestroomIcon color="primary" fontSize="large" />, title: 'Family Visit Visa', desc: 'Visit family members residing abroad with proper sponsorship documentation.' },
    { icon: <BusinessCenterIcon color="primary" fontSize="large" />, title: 'Business Visit Visa', desc: 'Attend meetings, conferences, trade fairs, or business negotiations internationally.' },
    { icon: <FlightIcon color="primary" fontSize="large" />, title: 'Transit Visa', desc: 'Short-stop visa for passengers transiting through international airports.' },
];

const requirements = [
    'Valid passport (minimum 6 months validity beyond travel dates)',
    'Bank statements (last 3–6 months)',
    'Travel itinerary and hotel bookings',
    'Return flight ticket',
    'Travel health insurance',
    'No objection certificate (NOC) from employer',
    'Property/tax documents (proof of ties to home country)',
    'Invitation letter (for family/business visits)',
];

const tips = [
    'Apply well in advance — at least 4–6 weeks before travel.',
    'Ensure bank statement shows sufficient balance throughout the stay.',
    'Strong ties to your home country significantly improve approval chances.',
    'Avoid gaps or inconsistencies in your document set.',
    'Our consultants review your full profile before submission.',
];

export default function VisitVisa() {
    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">

                {/* HERO */}
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography variant="h2" component="h1" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.7rem', sm: '2.3rem', md: '3rem' }, mb: 2 }}>
                        Visit Visa Services
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 750, mx: 'auto', fontSize: { xs: '0.95rem', md: '1.2rem' }, lineHeight: 1.7 }}>
                        Seamless handling of tourist, family, and business visit visa applications — maximizing your chances of approval.
                    </Typography>
                </Box>

                {/* VISA TYPES */}
                <Box sx={{ mb: { xs: 6, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Visa Types We Handle
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {visaTypes.map((v, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                                    <Box sx={{ flexShrink: 0, p: 1.5, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{v.icon}</Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{v.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">{v.desc}</Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* REQUIREMENTS & TIPS */}
                <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: { xs: 6, md: 10 } }}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' }, mb: { xs: 2, md: 3 } }}>
                            Common Requirements
                        </Typography>
                        <List dense>
                            {requirements.map((r, i) => (
                                <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}><CheckCircleIcon color="primary" fontSize="small" /></ListItemIcon>
                                    <ListItemText primary={r} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                </ListItem>
                            ))}
                        </List>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.2rem', md: '1.8rem' }, mb: { xs: 2, md: 3 } }}>
                            Tips for Approval
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            {tips.map((tip, i) => (
                                <Paper key={i} elevation={0} sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                                    <CheckCircleIcon color="primary" fontSize="small" sx={{ flexShrink: 0, mt: 0.3 }} />
                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{tip}</Typography>
                                </Paper>
                            ))}
                        </Box>
                    </Grid>
                </Grid>

                {/* CTA */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: 2, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Plan Your Visit with Confidence
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Let us review your profile and prepare a strong visit visa application.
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
