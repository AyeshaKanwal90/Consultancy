'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EuroIcon from '@mui/icons-material/Euro';
import WorkIcon from '@mui/icons-material/Work';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import VerifiedIcon from '@mui/icons-material/Verified';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const universities = [
    {
        name: 'University of Europe for Applied Sciences',
        location: 'Amsterdam Campus',
        type: 'Private',
        highlights: [
            'Modern, career-oriented applied university',
            'Strong focus on practical education & industry exposure',
            'English-taught Bachelor\'s & Master\'s programs',
            'Applied learning with employer connections',
        ],
    },
    {
        name: 'University of Amsterdam',
        location: 'Amsterdam',
        type: 'Public',
        highlights: [
            'One of the top-ranked public research universities in Europe',
            'Globally recognized academic excellence',
            'Wide range of English-taught programs',
            'Strong international student community',
        ],
    },
];

const applicationSteps = [
    'Receive admission letter from a Dutch university',
    'University applies for your MVV (student visa) on your behalf',
    'Submit required documents as requested by the university',
    'IND (Dutch Immigration) processes the application',
    'Collect your MVV from the Dutch Embassy or consulate',
    'Travel to the Netherlands and convert MVV to a residence permit',
];

const financialOptions = [
    'Bank statement showing sufficient funds, OR',
    'Blocked account / financial guarantee accepted',
    'Both options are equally valid for visa purposes',
    'No fixed minimum — funds must cover tuition and living costs',
];

const studentWorkFacts = [
    { label: 'Working Hours', value: 'Up to 16 hrs/week' },
    { label: 'Average Hourly Wage', value: '€15–16 per hour' },
    { label: 'Monthly Earnings', value: '~€900–1,000 (approximate)' },
];

const commonJobs = ['Cafes & Restaurants', 'Retail & Supermarkets', 'On-campus Roles', 'Hospitality & Events', 'Freelance & Tech'];

const faqs = [
    {
        q: 'What is the visa success rate for the Netherlands?',
        a: 'The visa success rate is close to 100% for strong, genuine, and complete applications. The refusal rate is less than 1%, making the Netherlands one of the safest European study destinations. Correct documentation, a relevant academic background, and a clear study plan are essential.',
    },
    {
        q: 'How does the Dutch student visa process work?',
        a: 'In the Netherlands, the university applies for the MVV (student visa) directly on behalf of the student. Consultants do not influence the visa decision — the entire process is handled transparently by the university and the Dutch Immigration Authority (IND).',
    },
    {
        q: 'What are the tuition fees in the Netherlands?',
        a: "Master's program fees are approximately €16,250 per year, paid upfront. There is no application fee charged by the universities. The visa fee is €500.",
    },
    {
        q: 'What financial proof is needed for the Netherlands?',
        a: 'Both a bank statement and a blocked/guaranteed account are acceptable for visa purposes. This flexibility makes the Netherlands more accessible compared to many other European countries.',
    },
    {
        q: 'Can I work while studying in the Netherlands?',
        a: 'Yes. International students can work up to 16 hours per week during studies. The average wage is €15–16 per hour, which helps students manage their living expenses while studying.',
    },
    {
        q: 'What happens after graduation?',
        a: 'After completing their degree, students are eligible for a 1-year Post Study Work Visa (PSW), which allows them to live, work, and search for a full-time job in the Netherlands.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInNetherlands() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' },
                            color: 'primary.main',
                        }}
                    >
                        Study in the Netherlands
                    </Typography>
                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{
                            maxWidth: 780,
                            mx: 'auto',
                            lineHeight: 1.8,
                            fontSize: { xs: '0.95rem', md: '1.15rem' },
                        }}
                    >
                        One of Europe's most popular study destinations — with a near 100% visa success rate, a strong economy, quality education, and excellent work opportunities for international students.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['~100% Visa Success Rate', '16 hrs/week Work Rights', '1-Year Post-Study Work Visa', 'University-Managed MVV Process'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small" sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── VISA SUCCESS HIGHLIGHT ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2.5, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa Success & Application Process
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 4 }} alignItems="stretch">
                        {/* Success Rate Card */}
                        <Grid item xs={12} md={4}>
                            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '2px solid', borderColor: 'primary.main', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                                <VerifiedIcon color="primary" sx={{ fontSize: { xs: 36, md: 52 } }} />
                                <Typography variant="h3" fontWeight={800} color="primary" sx={{ fontSize: { xs: '2rem', md: '3rem' }, lineHeight: 1 }}>~100%</Typography>
                                <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Visa Success Rate</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>
                                    Refusal rate is less than 1% — one of the safest European destinations for students.
                                </Typography>
                            </Paper>
                        </Grid>
                        {/* Process Info */}
                        <Grid item xs={12} md={8}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, color: 'primary.main', mb: 1 }}>
                                    How the MVV Application Works
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                                    In the Netherlands, <strong>consultants do not influence the visa decision</strong>. Once an application is submitted, the entire process is handled directly by the university. The university applies for the MVV (student visa) on behalf of the student — increasing transparency and trust.
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                                    {applicationSteps.map((step, i) => (
                                        <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                                            <CheckCircleIcon color="primary" sx={{ fontSize: 17, mt: 0.2, flexShrink: 0 }} />
                                            <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{step}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Universities in Amsterdam
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={250}
                        desktopGrid={{ xs: 12, sm: 6, spacing: 2 }}
                        items={universities.map((u, i) => (
                            <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1.1rem' }, lineHeight: 1.3, mb: 0.5 }}>{u.name}</Typography>
                                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1, fontSize: { xs: '0.72rem', md: '0.8rem' } }}>{u.location}</Typography>
                                <Chip label={u.type} size="small" color={u.type === 'Public' ? 'success' : 'warning'} sx={{ mb: { xs: 1.5, md: 2 }, fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 18, md: 24 } }} />
                                <List dense>
                                    {u.highlights.map((h, j) => (
                                        <ListItem key={j} sx={{ px: 0, py: { xs: 0.2, md: 0.3 } }}>
                                            <ListItemIcon sx={{ minWidth: { xs: 20, md: 26 } }}><CheckCircleIcon color="primary" sx={{ fontSize: { xs: 13, md: 16 } }} /></ListItemIcon>
                                            <ListItemText primary={h} primaryTypographyProps={{ fontSize: { xs: '0.72rem', sm: '0.8rem', md: '0.875rem' }, color: 'text.secondary' }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        ))}
                    />
                    <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, bgcolor: 'rgba(20,184,166,0.07)', borderRadius: 2, textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.875rem' } }}>
                            Amsterdam is the capital city of the Netherlands — a major international hub with a population of ~18 million, ranked among the wealthiest EU nations with a high standard of living and a strong job market.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── TUITION & COSTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Tuition Fees & Costs
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {[
                            { label: "Master's Program Fee", value: '€16,250/yr', sub: 'Paid upfront — no application fee charged' },
                            { label: 'Student Visa Fee', value: '€500', sub: 'One-time MVV/residence permit fee' },
                            { label: 'Average Hourly Wage', value: '€15–16/hr', sub: 'Among the highest student wages in Europe' },
                            { label: 'Post-Study Work Visa', value: '1 Year', sub: 'Search for full-time employment after graduation' },
                        ].map((item, i) => (
                            <Grid item xs={6} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.25, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                                    <EuroIcon color="primary" sx={{ fontSize: { xs: 20, md: 36 }, mb: { xs: 0.5, md: 1 } }} />
                                    <Typography variant="h5" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.5rem' }, mb: 0.5, lineHeight: 1.2 }}>{item.value}</Typography>
                                    <Typography variant="subtitle2" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.65rem', sm: '0.78rem', md: '0.9rem' }, lineHeight: 1.3 }}>{item.label}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.6rem', sm: '0.72rem', md: '0.82rem' } }}>{item.sub}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── FINANCIAL REQUIREMENTS & WORK ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Grid container spacing={{ xs: 2, md: 6 }}>
                        {/* Financial Requirements */}
                        <Grid item xs={12} md={6}>
                            <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' }, mb: { xs: 1.5, md: 3 } }}>
                                Financial Requirements
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                                For visa purposes, both of the following options are acceptable — offering more flexibility than many other European countries:
                            </Typography>
                            <List dense>
                                {financialOptions.map((item, i) => (
                                    <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 30 }}><CheckCircleIcon color="primary" sx={{ fontSize: 18 }} /></ListItemIcon>
                                        <ListItemText primary={item} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                    </ListItem>
                                ))}
                            </List>
                        </Grid>

                        {/* Work Opportunities */}
                        <Grid item xs={12} md={6}>
                            <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' }, mb: { xs: 1.5, md: 3 } }}>
                                Work Opportunities
                            </Typography>
                            <Grid container spacing={1.5} sx={{ mb: 2 }}>
                                {studentWorkFacts.map((f, i) => (
                                    <Grid item xs={12} key={i}>
                                        <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{f.label}</Typography>
                                            <Typography variant="subtitle2" fontWeight={700} color="primary" sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{f.value}</Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                            <Typography variant="subtitle2" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.85rem', md: '0.9rem' } }}>Common Student Jobs:</Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {commonJobs.map((j, i) => (
                                    <Chip key={i} label={j} size="small" variant="outlined" color="primary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }} />
                                ))}
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── POST-STUDY WORK ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 3, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Post-Study Work Opportunity
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 4 }} justifyContent="center">
                        <Grid item xs={12} md={8}>
                            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 3, border: '2px solid', borderColor: 'primary.main', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
                                <Box sx={{ position: 'absolute', top: -15, right: -15, width: 100, height: 100, borderRadius: '50%', bgcolor: 'rgba(20,184,166,0.08)' }} />
                                <FlightTakeoffIcon color="primary" sx={{ fontSize: { xs: 32, md: 44 }, mb: 1 }} />
                                <Typography variant="h4" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1.8rem', md: '2.5rem' }, mb: 0.5 }}>1 Year</Typography>
                                <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' } }}>Post Study Work Visa (PSW)</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' }, maxWidth: 520, mx: 'auto' }}>
                                    After completing their degree, students are eligible for a <strong>1-year Post Study Work Visa</strong>, which allows them to live, work, and search for a full-time job anywhere in the Netherlands.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── FAQs ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Frequently Asked Questions
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {faqs.map((faq, i) => {
                            const isHiddenOnMobile = !showAllFaqs && i >= MOBILE_FAQ_LIMIT;
                            return (
                                <Box key={i} sx={{ display: { xs: isHiddenOnMobile ? 'none' : 'block', md: 'block' } }}>
                                    <Accordion sx={{ bgcolor: 'background.paper', borderRadius: '12px !important', '&:before': { display: 'none' }, border: '1px solid', borderColor: 'divider' }}>
                                        <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />} sx={{ px: { xs: 2, md: 3 } }}>
                                            <Typography fontWeight={600} sx={{ fontSize: { xs: '0.875rem', md: '0.95rem' } }}>{faq.q}</Typography>
                                        </AccordionSummary>
                                        <AccordionDetails sx={{ px: { xs: 2, md: 3 }, pt: 0 }}>
                                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{faq.a}</Typography>
                                        </AccordionDetails>
                                    </Accordion>
                                </Box>
                            );
                        })}
                    </Box>
                    {faqs.length > MOBILE_FAQ_LIMIT && (
                        <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'center', mt: 1.5 }}>
                            <Button size="small" variant="outlined" color="primary" onClick={() => setShowAllFaqs(v => !v)}
                                sx={{ borderRadius: 3, fontSize: '0.78rem', textTransform: 'none', px: 3 }}>
                                {showAllFaqs ? 'Show fewer FAQs' : `Show all ${faqs.length} FAQs`}
                            </Button>
                        </Box>
                    )}
                </Box>

                {/* ── CTA ── */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: { xs: 2, md: 4 }, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Ready to Study in the Netherlands?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Book a free consultation with our Netherlands specialists — from university selection to MVV approval, we handle it all.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.studyinholland.nl/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore Study in Holland
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
