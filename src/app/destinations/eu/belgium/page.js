'use client';
import * as React from 'react';
import UniCarousel from '@/components/UniCarousel';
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
import Divider from '@mui/material/Divider';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkIcon from '@mui/icons-material/Work';
import LockIcon from '@mui/icons-material/Lock';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LanguageIcon from '@mui/icons-material/Language';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'GDP per Capita', value: '$56,220' },
    { label: 'Avg Tuition', value: '€3k–6k/yr' },
    { label: 'Living Cost', value: '€750–1,100/mo' },
    { label: 'Work Rights', value: '20 hrs/week' },
    { label: 'Legal Min. Wage', value: '€13.08/hr' },
    { label: 'Blocked Account', value: '€10k–11k' },
];

const universities = [
    { name: 'KU Leuven', note: 'Consistently ranked among top EU universities', badge: 'Top Ranked' },
    { name: 'Ghent University', note: 'Strong in sciences, engineering & social sciences', badge: 'Research' },
    { name: 'Université catholique de Louvain', note: 'French-speaking, internationally recognized', badge: 'Research' },
    { name: 'University of Antwerp', note: 'Urban campus, strong in law & economics', badge: 'Urban' },
    { name: 'Vrije Universiteit Brussel', note: 'Located in Brussels — capital of the EU', badge: 'EU Capital' },
];

const programFields = [
    'Business & Management', 'Engineering & Technology', 'Computer Science & IT',
    'Social Sciences', 'Life Sciences & Health', 'Arts & Design', 'International Relations',
];

const visaDocs = [
    'University admission letter',
    'Blocked account confirmation (€10,000–€11,000)',
    'Paid tuition fee (if required by university)',
    'Valid passport',
    'Health insurance',
    'Academic documents',
    'Visa application form',
];

const topJobs = [
    'Early Childhood Teacher',
    'Home-Based Personal Care Worker',
    'Domestic Cleaner / Helper',
    'Child Care Worker',
    'Medical Secretary',
];

const postStudySectors = ['IT & Technology', 'Engineering', 'Business & Finance', 'Healthcare', 'Research & Academia'];

const whyBelgium = [
    'High-quality European education system',
    'Affordable tuition compared to many EU countries',
    'English-taught programs widely available',
    '12th richest economy per capita globally',
    'Central location — easy travel to France, Germany, Netherlands',
    'Home to major EU institutions',
    'Legal minimum wage €13.08/hr (as of Jan 2026)',
    'Strong post-study career opportunities',
];

const faqs = [
    {
        q: 'What is a blocked account and why does Belgium require it?',
        a: 'Belgium requires a blocked account instead of a regular bank statement. You deposit €10,000–€11,000 into a specially designated account before your visa application. Once you arrive in Belgium, this amount is released to you monthly to cover living expenses. This gives immigration authorities confidence that you can financially support yourself.',
    },
    {
        q: 'What is the minimum wage for students in Belgium?',
        a: 'Since 1 January 2026, the general minimum wage in Belgium is €2,154.11 per month (38 hrs/week) or €13.08 per hour. This is the legal floor — most sectors have an even higher minimum wage set by sectoral agreements.',
    },
    {
        q: 'How many hours can international students work per week?',
        a: 'Students can work up to 20 hours per week during semesters. During official academic holidays, full-time work is permitted. Part-time earnings of €800–€1,200/month are typical depending on hours and job type.',
    },
    {
        q: 'What are the tuition fees for non-EU students?',
        a: 'For non-EU students, tuition fees range from €2,500–€9,000 per year. The average for most programs falls between €3,000–€6,000 per year. EU students benefit from lower fees of €800–€4,000 per year.',
    },
    {
        q: 'Do I need to know Dutch or French to study in Belgium?',
        a: 'Not necessarily. Many programs are fully taught in English. However, knowledge of a local language (Dutch, French, or German depending on the region) significantly improves your job prospects in Belgium after graduation.',
    },
    {
        q: 'What are the most in-demand jobs for students in Belgium?',
        a: 'The top 5 most common occupations in Belgium are: Early Childhood Teacher, Home-Based Personal Care Worker, Domestic Cleaner/Helper, Child Care Worker, and Medical Secretary. For post-study careers, IT & Technology, Engineering, Business & Finance, and Healthcare are the strongest sectors.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInBelgium() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in Belgium
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        The 12th richest economy per capita in the world — home to top EU universities, globally ranked programs, and a legal minimum wage of €13.08/hr at the heart of Europe.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['Blocked Account System', '20 hrs/week Work Rights', '€13.08/hr Min. Wage', 'EU Institutional Hub'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small"
                                sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── KEY STATS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Grid container spacing={{ xs: 1.5, md: 2 }}>
                        {highlights.map((item, i) => (
                            <Grid item xs={6} sm={4} md={2} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', textAlign: 'center', height: '100%' }}>
                                    <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.82rem', sm: '0.92rem', md: '1rem' }, mb: 0.5 }}>{item.value}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' } }}>{item.label}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── BLOCKED ACCOUNT HIGHLIGHT ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: { xs: 2, md: 3 }, border: '2px solid', borderColor: 'primary.main', bgcolor: 'rgba(20,184,166,0.05)' }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: { xs: 2, md: 3 }, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                            <Box sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 3, bgcolor: 'rgba(20,184,166,0.15)', flexShrink: 0 }}>
                                <LockIcon color="primary" sx={{ fontSize: { xs: 32, md: 44 } }} />
                            </Box>
                            <Box sx={{ flexGrow: 1 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1, flexWrap: 'wrap' }}>
                                    <Typography variant="h5" fontWeight={800} sx={{ fontSize: { xs: '1rem', md: '1.3rem' } }}>
                                        Blocked Account Required
                                    </Typography>
                                    <Chip label="Important" size="small" color="warning" sx={{ fontSize: '0.65rem', height: 22 }} />
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, mb: 2, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                                    Belgium requires a <strong>blocked account</strong> — not a regular bank statement. You deposit the required amount before your visa application, and it is released to you monthly upon arrival in Belgium to cover living expenses.
                                </Typography>
                                <Grid container spacing={{ xs: 1.5, md: 2 }}>
                                    {[
                                        { label: 'Required Amount', value: '€10,000 – €11,000' },
                                        { label: 'Period', value: '1 Year (released monthly)' },
                                        { label: 'Purpose', value: 'Living expenses coverage' },
                                    ].map((item, i) => (
                                        <Grid item xs={12} sm={4} key={i}>
                                            <Box sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'rgba(20,184,166,0.3)', textAlign: 'center' }}>
                                                <Typography variant="subtitle2" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.value}</Typography>
                                                <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.65rem', md: '0.72rem' } }}>{item.label}</Typography>
                                            </Box>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        </Box>
                    </Paper>
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Top Universities
                    </Typography>
                    <UniCarousel universities={universities} />
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 2, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1.5 }}>Popular Fields of Study</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {programFields.map((f) => (
                                <Chip key={f} label={f} size="small" variant="outlined" color="primary" sx={{ fontSize: { xs: '0.65rem', md: '0.72rem' } }} />
                            ))}
                        </Box>
                    </Paper>
                </Box>

                {/* ── FEES & COSTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Tuition Fees & Living Costs
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Tuition */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Tuition Fees</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                    {[
                                        { label: 'Application Fee', value: '€50 – €200', sub: 'Varies by university' },
                                        { label: 'EU Students', value: '€800 – €4,000 /yr', sub: 'Lower subsidized rate' },
                                        { label: 'Non-EU Students', value: '€2,500 – €9,000 /yr', sub: 'International student rate' },
                                        { label: 'Average (Most Programs)', value: '€3,000 – €6,000 /yr', sub: 'Typical range across universities' },
                                    ].map((row, i) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1 }}>
                                                <Box>
                                                    <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{row.label}</Typography>
                                                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.68rem' }}>{row.sub}</Typography>
                                                </Box>
                                                <Typography variant="subtitle2" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }}>{row.value}</Typography>
                                            </Box>
                                            {i < 3 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>

                        {/* Living cost + wage */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', flexGrow: 1 }}>
                                    <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Living Costs</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                        Includes accommodation, food, transport, insurance, and utilities.
                                    </Typography>
                                    <Box sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }}>Monthly Average</Typography>
                                        <Typography variant="h6" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.2rem' } }}>€750 – €1,100</Typography>
                                    </Box>
                                </Paper>

                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'primary.main', bgcolor: 'rgba(20,184,166,0.04)' }}>
                                    <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Legal Minimum Wage</Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>Per hour (as of Jan 2026)</Typography>
                                            <Typography variant="subtitle1" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.1rem' } }}>€13.08</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>Monthly (38 hrs/week)</Typography>
                                            <Typography variant="subtitle1" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.1rem' } }}>€2,154.11</Typography>
                                        </Box>
                                    </Box>
                                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                                        * Most sectors have even higher wages set by sectoral agreements.
                                    </Typography>
                                </Paper>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WORK RIGHTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Work Opportunities
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Work hours cards */}
                        {[
                            { label: 'During Semester', hours: '20 hrs/week', sub: 'Part-time work allowed on & off campus', highlight: true },
                            { label: 'During Holidays', hours: 'Full-time', sub: 'Full-time work during official academic holidays', highlight: false },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={6} md={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: item.highlight ? 'primary.main' : 'divider', bgcolor: item.highlight ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    <WorkIcon color="primary" sx={{ fontSize: { xs: 32, md: 40 }, mb: 1 }} />
                                    <Typography variant="h4" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>{item.hours}</Typography>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ mt: 0.5, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.label}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }}>{item.sub}</Typography>
                                </Paper>
                            </Grid>
                        ))}

                        {/* Top jobs */}
                        <Grid item xs={12} md={4}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1.5 }}>
                                    Top 5 Student Jobs
                                </Typography>
                                <List dense disablePadding>
                                    {topJobs.map((job, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.4 }}>
                                            <ListItemIcon sx={{ minWidth: 26 }}>
                                                <Chip label={i + 1} size="small" color="primary" sx={{ width: 20, height: 20, fontSize: '0.6rem', '& .MuiChip-label': { px: 0 } }} />
                                            </ListItemIcon>
                                            <ListItemText primary={job} primaryTypographyProps={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>

                        {/* Part-time earnings */}
                        <Grid item xs={12}>
                            <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                    <strong>Typical student part-time earnings:</strong> €800 – €1,200/month
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' } }}>
                                    Avg student wage: €10 – €13/hr (legal floor: €13.08/hr)
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── VISA REQUIREMENTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Student Visa Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        <Grid item xs={12} md={7}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Required Documents</Typography>
                                <List dense disablePadding>
                                    {visaDocs.map((doc, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 16 }} /></ListItemIcon>
                                            <ListItemText primary={doc} primaryTypographyProps={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} md={5}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
                                {/* Language */}
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', flexGrow: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                        <LanguageIcon color="primary" />
                                        <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Languages</Typography>
                                    </Box>
                                    {[
                                        { lang: 'English', note: 'Many programs fully taught in English' },
                                        { lang: 'Dutch', note: 'Flemish region — improves job prospects' },
                                        { lang: 'French', note: 'Wallonia region — improves job prospects' },
                                        { lang: 'German', note: 'Eastern Belgium — smaller community' },
                                    ].map((l, i) => (
                                        <Box key={i} sx={{ mb: 1 }}>
                                            <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{l.lang}</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>{l.note}</Typography>
                                        </Box>
                                    ))}
                                </Paper>
                                {/* Post-study */}
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'primary.main', bgcolor: 'rgba(20,184,166,0.04)' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                                        <TrendingUpIcon color="primary" />
                                        <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.95rem', md: '1rem' } }}>Post-Study Sectors</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                                        {postStudySectors.map((s) => (
                                            <Chip key={s} label={s} size="small" variant="outlined" sx={{ fontSize: { xs: '0.62rem', md: '0.7rem' }, height: { xs: 20, md: 24 }, borderColor: 'rgba(255,255,255,0.2)' }} />
                                        ))}
                                    </Box>
                                </Paper>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WHY BELGIUM ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Belgium?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyBelgium.map((reason, i) => (
                            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 16, md: 20 }, flexShrink: 0, mt: 0.1 }} />
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.875rem' }, lineHeight: 1.6 }}>{reason}</Typography>
                            </Box>
                        ))}
                    />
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
                        Ready to Study in Belgium?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        From blocked account setup to university application — we handle every step of your Belgium journey.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.studyinbelgium.be/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore More About Study in Belgium
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
