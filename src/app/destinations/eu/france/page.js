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
import SchoolIcon from '@mui/icons-material/School';
import EuroIcon from '@mui/icons-material/Euro';
import WorkIcon from '@mui/icons-material/Work';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const eduTypes = [
    {
        title: 'Public Universities',
        icon: <AccountBalanceIcon color="primary" fontSize="large" />,
        points: [
            'Government-funded with low tuition fees',
            'Strong focus on academics and research',
            'Internationally recognized degrees',
            'Very affordable compared to other European countries',
        ],
        highlight: true,
    },
    {
        title: 'Private Institutions & Grandes Écoles',
        icon: <SchoolIcon color="primary" fontSize="large" />,
        points: [
            'Tuition fees apply',
            'Highly selective and career-oriented',
            'Strong focus on Business, Engineering, Management & Technology',
            'Many programs taught in English',
        ],
        highlight: false,
    },
];

const eligibilitySections = [
    {
        label: "Bachelor's Degree",
        requirements: [
            'Completion of 12 years of education',
            'Relevant academic background',
            'English or French language proficiency (as required by the program)',
        ],
    },
    {
        label: "Master's Degree",
        requirements: [
            "Relevant Bachelor's degree",
            'Minimum CGPA according to university requirements',
            'English-taught programs: IELTS 6.0–6.5 (or equivalent)',
            'French-taught programs: French language proficiency (B1/B2)',
        ],
    },
];

const universities = [
    {
        name: 'ICN Business School',
        type: 'Private',
        highlights: [
            'Triple-accredited business school',
            'Strong focus on Management, Finance & Innovation',
            'Campuses in Nancy, Paris, and Berlin',
            'English and French-taught programs available',
        ],
    },
    {
        name: 'BSI (Business Science Institute)',
        type: 'Private',
        highlights: [
            'Executive and professional Master\'s programs',
            'Focus on Business, Strategy & Governance',
            'International academic network',
            'Flexible learning formats',
        ],
    },
    {
        name: 'Collège de Paris',
        type: 'Private',
        highlights: [
            'Wide range of Bachelor\'s & Master\'s programs',
            'Located in the heart of Paris',
            'Programs in Business, Communication & Technology',
            'English-taught options available',
        ],
    },
];

const visaSteps = [
    'Receive admission letter from a French institution',
    'Register online via the Campus France portal',
    'Attend academic document verification session',
    'Book visa appointment at the French Embassy or VFS center',
    'Submit biometric data and required documents',
    'Proof of funds: Bank statement (€35–45 equivalent per day)',
];

const studentWorkFacts = [
    { label: 'Working Hours', value: 'Up to 20 hrs/week' },
    { label: 'Average Hourly Wage', value: '€9–11 per hour' },
    { label: 'Monthly Earnings', value: '€700–900 (approximate)' },
];

const commonJobs = ['Cafes & Restaurants', 'Supermarkets & Retail', 'On-campus Student Roles', 'Tutoring & Language Support'];

const faqs = [
    {
        q: 'Do I need to learn French to study in France?',
        a: 'Not necessarily. Many universities — especially at the Master\'s level — offer fully English-taught programs. However, for French-taught programs, you will need to demonstrate French language proficiency at the B1 or B2 level.',
    },
    {
        q: 'What is Campus France?',
        a: 'Campus France is the French national agency for the promotion of French higher education to international students. Most international applicants must register through the Campus France portal in their home country before applying for a student visa.',
    },
    {
        q: 'How much does it cost to study in France?',
        a: 'Public university tuition is very affordable: approximately €2,770/year for a Bachelor\'s and €3,770/year for a Master\'s. Living costs average €700–1,000 per month, covering accommodation, food, transport, insurance, and personal expenses.',
    },
    {
        q: 'Can I work while studying in France?',
        a: 'Yes. International students can work up to 20 hours per week during their studies. The average student wage is €9–11 per hour, which can help cover living expenses.',
    },
    {
        q: 'How much money do I need to show for the France student visa?',
        a: 'You must demonstrate sufficient financial resources on your bank statement — generally equivalent to €35–45 per day of your stay. This must be shown as part of your visa application.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInFrance() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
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
                        Study in France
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
                        One of Europe's leading study destinations — offering high-quality education, affordable tuition at public universities, and globally recognized degrees with a rich cultural academic environment.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['Affordable Public Universities', 'English-Taught Master\'s Programs', 'Rich Cultural Environment', 'Europe\'s Academic Hub'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small" sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── EDUCATION SYSTEM ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education System in France
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 4 }}>
                        {eduTypes.map((edu, i) => (
                            <Grid item xs={6} md={6} key={i}>
                                <Paper
                                    elevation={edu.highlight ? 4 : 0}
                                    sx={{
                                        p: { xs: 1.5, md: 4 },
                                        height: '100%',
                                        borderRadius: { xs: 2, md: 3 },
                                        border: '1px solid',
                                        borderColor: edu.highlight ? 'primary.main' : 'divider',
                                        position: 'relative',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {edu.highlight && (
                                        <Chip label="Popular" color="primary" size="small" sx={{ position: 'absolute', top: 8, right: 8, fontSize: '0.6rem', height: 18 }} />
                                    )}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 }, mb: { xs: 1, md: 2 } }}>
                                        <Box sx={{ p: { xs: 0.75, md: 1.5 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', display: { xs: 'none', sm: 'block' } }}>{edu.icon}</Box>
                                        <Typography variant="h5" fontWeight={700} sx={{ fontSize: { xs: '0.8rem', sm: '1rem', md: '1.3rem' }, lineHeight: 1.3 }}>{edu.title}</Typography>
                                    </Box>
                                    <List dense>
                                        {edu.points.map((p, j) => (
                                            <ListItem key={j} sx={{ px: 0, py: { xs: 0.2, md: 0.4 } }}>
                                                <ListItemIcon sx={{ minWidth: { xs: 20, md: 28 } }}><CheckCircleIcon color="primary" sx={{ fontSize: { xs: 14, md: 18 } }} /></ListItemIcon>
                                                <ListItemText primary={p} primaryTypographyProps={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.95rem' } }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── ELIGIBILITY ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Eligibility Criteria
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {eligibilitySections.map((sec, i) => (
                            <Accordion key={i} defaultExpanded={i === 0} sx={{ bgcolor: 'background.paper', borderRadius: '12px !important', '&:before': { display: 'none' }, border: '1px solid', borderColor: 'divider' }}>
                                <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />} sx={{ px: { xs: 2, md: 3 } }}>
                                    <Typography fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, color: 'primary.main' }}>
                                        {sec.label}
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails sx={{ px: { xs: 2, md: 3 }, pt: 0, pb: 2 }}>
                                    <List dense>
                                        {sec.requirements.map((r, j) => (
                                            <ListItem key={j} sx={{ px: 0, py: 0.4 }}>
                                                <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 17 }} /></ListItemIcon>
                                                <ListItemText primary={r} primaryTypographyProps={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Box>

                {/* ── COST OF STUDY ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Tuition Fees & Living Costs
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {[
                            { label: "Bachelor's Tuition (Public)", value: '~€2,770/yr', sub: 'Public universities, government-funded' },
                            { label: "Master's Tuition (Public)", value: '~€3,770/yr', sub: 'Public universities, government-funded' },
                            { label: 'Monthly Living Costs', value: '€700–1,000', sub: 'Accommodation, food, transport & personal expenses' },
                            { label: 'Visa Bank Statement', value: '€35–45/day', sub: 'Proof of sufficient funds required for visa' },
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

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Student Visa Process
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 6 }}>
                        <Grid item xs={12} md={6}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                                International students must apply for a French long-stay student visa after receiving an admission letter. The process typically involves:
                            </Typography>
                            <List dense>
                                {visaSteps.map((step, i) => (
                                    <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 30 }}><CheckCircleIcon color="primary" sx={{ fontSize: 18 }} /></ListItemIcon>
                                        <ListItemText primary={step} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                    </ListItem>
                                ))}
                            </List>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.6rem' }, mb: { xs: 1.5, md: 3 } }}>
                                Campus France — Official Portal
                            </Typography>
                            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, border: '1px solid', borderColor: 'divider', borderRadius: 3, mb: 2 }}>
                                <Typography variant="body2" sx={{ lineHeight: 1.9, fontSize: { xs: '0.85rem', md: '0.95rem' }, mb: 2 }}>
                                    <strong>Campus France</strong> is the official French agency for promoting higher education to international students. Most applicants must register through the Campus France portal in their home country before applying for a visa.
                                </Typography>
                                {['Browse French universities and programs', 'Start your application online', 'Track document verification', 'Get guidance on student life in France'].map((p, i) => (
                                    <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mb: 0.75 }}>
                                        <CheckCircleIcon color="primary" sx={{ fontSize: 17, mt: 0.2, flexShrink: 0 }} />
                                        <Typography variant="body2" sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{p}</Typography>
                                    </Box>
                                ))}
                                <Button
                                    href="https://www.campusfrance.org/en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="outlined"
                                    size="small"
                                    color="primary"
                                    sx={{ mt: 2, textTransform: 'none', borderRadius: 2, fontSize: { xs: '0.8rem', md: '0.875rem' } }}
                                >
                                    Visit campusfrance.org →
                                </Button>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── FEATURED UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Featured Universities in France
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={230}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={universities.map((u, i) => (
                            <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.72rem', sm: '0.85rem', md: '1rem' }, lineHeight: 1.3, mb: { xs: 0.75, md: 1.5 } }}>{u.name}</Typography>
                                <Chip label={u.type} size="small" color={u.type === 'Public' ? 'success' : 'warning'} sx={{ mb: { xs: 1, md: 2 }, fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 18, md: 24 } }} />
                                <List dense>
                                    {u.highlights.map((h, j) => (
                                        <ListItem key={j} sx={{ px: 0, py: { xs: 0.2, md: 0.3 } }}>
                                            <ListItemIcon sx={{ minWidth: { xs: 20, md: 26 } }}><CheckCircleIcon color="primary" sx={{ fontSize: { xs: 13, md: 16 } }} /></ListItemIcon>
                                            <ListItemText primary={h} primaryTypographyProps={{ fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.85rem' }, color: 'text.secondary' }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        ))}
                    />
                </Box>

                {/* ── WORK WHILE STUDYING ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 3, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Work Opportunities for Students
                    </Typography>
                    <Grid container spacing={{ xs: 3, md: 5 }}>
                        <Grid item xs={12} md={6}>
                            <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1rem', md: '1.25rem' }, mb: 2, color: 'primary.main' }}>
                                Working During Studies
                            </Typography>
                            <Grid container spacing={2} sx={{ mb: 2 }}>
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
                        <Grid item xs={12} md={6}>
                            <Typography variant="h5" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1rem', md: '1.25rem' }, mb: 2, color: 'primary.main' }}>
                                Important Note
                            </Typography>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, border: '2px solid', borderColor: 'primary.main', position: 'relative', overflow: 'hidden' }}>
                                <Box sx={{ position: 'absolute', top: -10, right: -10, width: 80, height: 80, borderRadius: '50%', bgcolor: 'rgba(20,184,166,0.1)' }} />
                                <WorkIcon color="primary" sx={{ fontSize: { xs: 28, md: 36 }, mb: 1 }} />
                                <Typography variant="h4" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 0.5 }}>20 hrs/week</Typography>
                                <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Maximum Part-Time Work Allowance</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: { xs: '0.82rem', md: '0.875rem' } }}>
                                    International students in France can work up to 20 hours per week. Part-time work helps cover living expenses, though it is not sufficient to cover full tuition fees on its own.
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
                        Ready to Study in France?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Book a free consultation with our France specialists — from university selection to visa approval, we handle it all.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.campusfrance.org/en" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore Campus France
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
