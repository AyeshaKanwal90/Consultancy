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
import SchoolIcon from '@mui/icons-material/School';
import PublicIcon from '@mui/icons-material/Public';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import Link from 'next/link';

const destinations = [
    { name: 'Sweden 🇸🇪', desc: 'World-class universities, English programs, family visa options.', href: '/destinations/eu/sweden' },
    { name: 'Germany 🇩🇪', desc: 'Tuition-free public universities, blocked account, 18-month post-study work permit.', href: '/destinations/eu/germany' },
    { name: 'France 🇫🇷', desc: "Affordable public universities, English-taught Master's programs, rich cultural academic environment.", href: '/destinations/eu/france' },
    { name: 'United Kingdom', desc: 'Globally ranked universities, post-study work visa opportunities.' },
    { name: 'Canada 🇨🇦', desc: 'World-ranked universities, 24 hrs/week work rights, PGWP up to 3 years, and clear pathways to permanent residency.', href: '/destinations/hubs/canada' },
    { name: 'Australia 🇦🇺', desc: 'Top-ranked universities, 48 hrs/fortnight work rights, post-study work visa, and PR pathway opportunities.', href: '/destinations/hubs/australia' },
    { name: 'Finland 🇫🇮', desc: 'Innovation-driven education, English-taught programs, and up to 30 hrs/week work rights.', href: '/destinations/eu/finland' },
    { name: 'Netherlands 🇳🇱', desc: '~100% visa success rate, €15–16/hr wages, 1-year post-study work visa, university-managed MVV.', href: '/destinations/eu/netherlands' },
    { name: 'Malta 🇲🇹', desc: 'English-taught EU education, 3 intakes/year, affordable tuition, and strong university visa support.', href: '/destinations/eu/malta' },
    { name: 'Northern Cyprus 🇨🇾', desc: 'Up to 99% visa success, no embassy visit, dual UK + Cyprus degree, university-managed process.', href: '/destinations/others/northern-cyprus' },
    { name: 'Kyrgyzstan', desc: 'Affordable MBBS abroad — WHO-recognized universities, English-medium, no bank statement required, 100% visa ratio.', href: '/destinations/others/kyrgyzstan' },
    { name: 'Lithuania 🇱🇹', desc: 'EU-recognized degrees, affordable tuition (€2,200–5,600/yr), 40 hrs/week work rights, Schengen permit issued before arrival.', href: '/destinations/eu/lithuania' },
    { name: 'Ireland 🇮🇪', desc: 'English-speaking EU country, world-ranked universities, 20 hrs/week work rights, strong post-study career opportunities.', href: '/destinations/eu/ireland' },
    { name: 'Belgium 🇧🇪', desc: '12th richest economy per capita, €13.08/hr min. wage, blocked account system, KU Leuven & Ghent University.', href: '/destinations/eu/belgium' },
    { name: 'Turkey 🇹🇷', desc: 'Affordable tuition from €1,000/yr, English-taught programs, strong scholarships, and strategic Europe-Asia location.', href: '/destinations/others/turkey' },
    { name: 'New Zealand 🇳🇿', desc: 'Globally recognised degrees, April–May mid-year intake, spouse work rights, and high visa success rate.', href: '/destinations/hubs/new-zealand' },
];



export default function StudyAbroad() {
    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">

                {/* HERO */}
                <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
                    <Typography variant="h2" component="h1" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.7rem', sm: '2.3rem', md: '3rem' }, mb: 2 }}>
                        Study Abroad
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 750, mx: 'auto', fontSize: { xs: '0.95rem', md: '1.2rem' }, lineHeight: 1.7 }}>
                        Access 2000+ universities worldwide with end-to-end support — from admissions and scholarships to visa approval and pre-departure.
                    </Typography>
                </Box>

                {/* WHY STUDY ABROAD */}
                <Box sx={{ mb: { xs: 6, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Why Study Abroad?
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { icon: <SchoolIcon color="primary" fontSize="large" />, title: 'World-Class Degrees', desc: 'Earn internationally recognized qualifications from top-ranked institutions.' },
                            { icon: <PublicIcon color="primary" fontSize="large" />, title: 'Global Exposure', desc: 'Build a global network and experience diverse cultures and perspectives.' },
                            { icon: <EmojiEventsIcon color="primary" fontSize="large" />, title: 'Scholarship Opportunities', desc: 'Access merit and need-based scholarships to fund your education.' },
                            { icon: <SupportAgentIcon color="primary" fontSize="large" />, title: 'Career Advancement', desc: 'International degrees open doors to higher-paying careers globally.' },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} className="card-lift" sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                                    <Box sx={{ flexShrink: 0, p: 1.5, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{item.icon}</Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1rem', md: '1.2rem' } }}>{item.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* FEATURED DESTINATIONS */}
                <Box sx={{ mb: { xs: 6, md: 10 }, bgcolor: 'background.paper', p: { xs: 3, md: 5 }, borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Popular Study Destinations
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {destinations.map((dest, i) => (
                            <Grid item xs={12} sm={6} md={4} key={i}>
                                <Paper elevation={2} className="card-lift" sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: 3 }}>
                                    <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.15rem' } }}>{dest.name}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: dest.href ? 2 : 0 }}>{dest.desc}</Typography>
                                    {dest.href && (
                                        <Button component={Link} href={dest.href} size="small" sx={{ color: 'primary.main', p: 0, fontSize: '0.8rem' }}>
                                            Learn More →
                                        </Button>
                                    )}
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>




                {/* CTA */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: 2, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Ready to Start Your Journey?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Book a free consultation with our expert advisors today.
                    </Typography>
                    <Button component={Link} href="/contact" variant="contained" size="large"
                        className="btn-glow"
                        sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                        Book Free Consultation
                    </Button>
                </Box>

            </Container>
        </Box>
    );
}
