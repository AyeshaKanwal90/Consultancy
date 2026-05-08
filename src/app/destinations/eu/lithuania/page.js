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
import Divider from '@mui/material/Divider';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PublicIcon from '@mui/icons-material/Public';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import ArticleIcon from '@mui/icons-material/Article';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import VerifiedIcon from '@mui/icons-material/Verified';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'Tuition Range', value: '€2,200–5,600/yr' },
    { label: 'Avg. Tuition', value: '€3,200–4,000/yr' },
    { label: 'Living Cost', value: '€400–600/mo' },
    { label: 'Work Rights', value: '40 hrs/week' },
    { label: 'Application Fee', value: '€50–200' },
    { label: 'Student Wage', value: '€6–9/hr' },
];

const universities = [
    { name: 'Vilnius University', focus: 'Research & Sciences' },
    { name: 'Vilnius Gediminas Technical University', focus: 'Engineering & Technology' },
    { name: 'Kaunas University of Technology', focus: 'Technology & Innovation' },
    { name: 'Mykolas Romeris University', focus: 'Law, Social Sciences & Business' },
];

const programFields = ['Business', 'IT', 'Engineering', 'Health Sciences', 'Social Sciences', 'Law', 'Computer Science'];

const eligibility = [
    {
        level: "Bachelor's Degree",
        icon: <SchoolIcon color="primary" />,
        reqs: [
            '12 years of prior education',
            'Relevant academic background',
            'IELTS 5.5–6.0 (if required by university)',
        ],
    },
    {
        level: "Master's Degree",
        icon: <AccountBalanceIcon color="primary" />,
        reqs: [
            "Relevant Bachelor's degree",
            'Minimum CGPA as per university requirements',
            'IELTS 6.0–6.5 (if required by university)',
        ],
    },
];

const visaSteps = [
    {
        step: '01',
        icon: <ArticleIcon color="primary" />,
        title: 'Receive Admission Letter',
        desc: 'Obtain the official admission letter from your Lithuanian university.',
    },
    {
        step: '02',
        icon: <VerifiedIcon color="primary" />,
        title: 'MIGRIS Number Issued',
        desc: 'A MIGRIS registration number is issued — this is the unique Lithuanian immigration system reference for your case.',
    },
    {
        step: '03',
        icon: <PublicIcon color="primary" />,
        title: 'Apply via VFS Centre',
        desc: 'Submit your temporary residence permit application at a VFS centre abroad (e.g. Azerbaijan, Philippines, Thailand, Malaysia, etc.).',
    },
    {
        step: '04',
        icon: <FingerprintIcon color="primary" />,
        title: 'Biometrics & Documents',
        desc: 'Submit biometric data and copies of all required documents at the VFS centre.',
    },
    {
        step: '05',
        icon: <AccountBalanceIcon color="primary" />,
        title: 'Online Embassy Interview',
        desc: 'The Embassy of Lithuania conducts an online interview as part of the verification process.',
    },
    {
        step: '06',
        icon: <VerifiedIcon color="primary" />,
        title: 'Schengen Permit Issued',
        desc: 'A Schengen residence permit is issued before you travel — you receive it before even reaching Lithuania.',
    },
];

const requiredDocs = [
    'Valid passport',
    'Admission / acceptance letter from the university',
    'Bank statement (covering ~1 year of living expenses)',
    'Health insurance',
    'Biometric data (submitted at VFS centre)',
    'Copies of academic documents',
];

const whyLithuania = [
    'Affordable tuition — among the lowest in the EU',
    'Low cost of living (€400–600/mo)',
    'English-taught Bachelor\'s & Master\'s programs',
    'EU-recognized degrees accepted across Europe',
    'Schengen permit issued BEFORE reaching Lithuania',
    '40 hours/week work rights for international students',
    'No embassy visit — applications via VFS centres',
    'Online embassy interview — simple and stress-free',
];

const faqs = [
    {
        q: 'What is MIGRIS and why is it important?',
        a: 'MIGRIS is the Lithuanian Migration Information System. After receiving your admission letter, a MIGRIS number is issued to your case — this is your official reference in the Lithuanian immigration process and is required for submitting the residence permit application.',
    },
    {
        q: 'Do I need to visit the Lithuanian Embassy in person?',
        a: 'No. The application for the temporary residence permit is submitted at a VFS centre abroad (e.g. in Azerbaijan, Philippines, Thailand, Malaysia). Biometrics and document copies are handled there. The embassy then conducts an online interview.',
    },
    {
        q: 'Will I receive my Schengen permit before travelling to Lithuania?',
        a: 'Yes. A Schengen residence permit is issued before you depart — you will receive it prior to even reaching Lithuania, which is a major advantage of the Lithuanian permit process.',
    },
    {
        q: 'How much money do I need to show in my bank statement?',
        a: 'You must show proof of funds to cover approximately one year of living expenses. With average monthly costs of €400–600, this translates to roughly €4,800–7,200 for the year. The exact requirement may vary by university and immigration office.',
    },
    {
        q: 'How many hours can international students work per week in Lithuania?',
        a: 'International students are allowed to work up to 40 hours per week in Lithuania. Typical student wages are €6–9 per hour, which can help cover living expenses.',
    },
    {
        q: 'Are Lithuanian degrees recognised in other EU countries?',
        a: "Yes. Lithuania follows the European Higher Education Bologna system, meaning degrees are EU-recognized and accepted across Europe, giving graduates excellent mobility for further studies or employment.",
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInLithuania() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in Lithuania
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        An affordable and emerging EU study destination — EU-recognized degrees, English-taught programs, and a unique Schengen residence permit issued before you even arrive.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['EU-Recognized Degrees', '40 hrs/week Work Rights', 'Permit Before Arrival', 'Affordable Tuition'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small"
                                sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── KEY STATS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Grid container spacing={{ xs: 1.5, md: 2 }}>
                        {highlights.map((item, i) => (
                            <Grid item xs={6} sm={4} md={2} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', textAlign: 'center', height: '100%' }}>
                                    <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1.05rem' }, mb: 0.5 }}>{item.value}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.62rem', md: '0.72rem' } }}>{item.label}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── EDUCATION SYSTEM ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education System
                    </Typography>
                    <Typography variant="body2" color="text.secondary"
                        sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, maxWidth: 640, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                        Lithuania follows the European Higher Education (Bologna) system, making its degrees recognized across all EU member states.
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            {
                                type: 'Public Universities',
                                icon: <AccountBalanceIcon color="primary" />,
                                points: ['Government-recognized institutions', 'Affordable tuition fees', 'Strong academic & research focus', 'Degrees accepted across Europe'],
                            },
                            {
                                type: 'Private Universities',
                                icon: <BusinessIcon color="primary" />,
                                points: ['Slightly higher tuition fees', 'More flexible admissions', 'Career-oriented programs', 'Many English-taught courses'],
                            },
                        ].map((edu, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{edu.icon}</Box>
                                        <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>{edu.type}</Typography>
                                    </Box>
                                    <List dense disablePadding>
                                        {edu.points.map((p, j) => (
                                            <ListItem key={j} sx={{ px: 0, py: 0.4 }}>
                                                <ListItemIcon sx={{ minWidth: 26 }}><CheckCircleIcon color="primary" sx={{ fontSize: 15 }} /></ListItemIcon>
                                                <ListItemText primary={p} primaryTypographyProps={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Popular Universities
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={250}
                        desktopGrid={{ xs: 12, sm: 6, spacing: 2 }}
                        items={universities.map((uni, i) => (
                            <Paper elevation={0} className="card-lift" sx={{ p: { xs: 1.5, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', flexShrink: 0 }}>
                                    <SchoolIcon color="primary" sx={{ fontSize: { xs: 18, md: 24 } }} />
                                </Box>
                                <Box>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.78rem', md: '0.95rem' }, mb: 0.5 }}>{uni.name}</Typography>
                                    <Chip label={uni.focus} size="small" variant="outlined" sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 18, md: 24 }, borderColor: 'rgba(255,255,255,0.2)' }} />
                                </Box>
                            </Paper>
                        ))}
                    />

                    {/* Available fields */}
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1.5 }}>
                            Available Fields of Study
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {programFields.map((f) => (
                                <Chip key={f} label={f} size="small" color="primary" variant="outlined" sx={{ fontSize: { xs: '0.7rem', md: '0.78rem' } }} />
                            ))}
                        </Box>
                    </Paper>
                </Box>

                {/* ── ELIGIBILITY ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Eligibility Criteria
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {eligibility.map((req, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{req.icon}</Box>
                                        <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>{req.level}</Typography>
                                    </Box>
                                    <List dense disablePadding>
                                        {req.reqs.map((r, j) => (
                                            <ListItem key={j} sx={{ px: 0, py: 0.5 }}>
                                                <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 16 }} /></ListItemIcon>
                                                <ListItemText primary={r} primaryTypographyProps={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── FEES & COSTS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Tuition Fees & Living Costs
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Fees breakdown */}
                        <Grid item xs={12} md={8}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Cost Breakdown</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                                    {[
                                        { label: 'Application Fee', value: '€50 – €200', sub: 'Varies by university' },
                                        { label: 'Tuition Fee (Range)', value: '€2,200 – €5,600 /yr', sub: 'Depends on course & university' },
                                        { label: 'Tuition Fee (Average)', value: '€3,200 – €4,000 /yr', sub: 'Most programs fall in this range' },
                                        { label: 'Living Cost', value: '€400 – €600 /mo', sub: 'Accommodation, food, transport, insurance & personal' },
                                    ].map((row, i) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1 }}>
                                                <Box>
                                                    <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }}>{row.label}</Typography>
                                                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: { xs: '0.68rem', md: '0.75rem' } }}>{row.sub}</Typography>
                                                </Box>
                                                <Typography variant="subtitle1" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.88rem', md: '1rem' } }}>{row.value}</Typography>
                                            </Box>
                                            {i < 3 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>

                        {/* Work rights */}
                        <Grid item xs={12} md={4}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'primary.main', bgcolor: 'rgba(20,184,166,0.04)', display: 'flex', flexDirection: 'column', gap: 2, justifyContent: 'center' }}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <WorkIcon color="primary" sx={{ fontSize: { xs: 36, md: 48 }, mb: 1 }} />
                                    <Typography variant="h3" fontWeight={900} color="primary" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, lineHeight: 1 }}>40 hrs</Typography>
                                    <Typography variant="body2" fontWeight={600} sx={{ mt: 0.5, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>Per Week Work Rights</Typography>
                                    <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.08)' }} />
                                    <Typography variant="h5" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1.2rem', md: '1.5rem' } }}>€6 – €9</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', md: '0.78rem' } }}>Typical student hourly wage</Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Bank statement note */}
                    <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Bank Statement:</strong> Must show funds covering approximately one year of living expenses — enough to cover accommodation, food, transport, insurance, and personal expenses.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa & Residence Permit Process
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        Lithuania issues a Schengen residence permit <strong>before you travel</strong> — you receive it prior to arriving in Lithuania.
                    </Typography>

                    {/* Schengen highlight */}
                    <Paper elevation={0} sx={{ mb: { xs: 2.5, md: 4 }, p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '2px solid', borderColor: 'primary.main', bgcolor: 'rgba(20,184,166,0.05)', display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <VerifiedIcon color="primary" sx={{ fontSize: { xs: 28, md: 36 }, flexShrink: 0, mt: 0.3 }} />
                        <Box>
                            <Typography variant="h6" fontWeight={800} sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' }, mb: 0.5 }}>Schengen Permit Issued Before Arrival</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' }, lineHeight: 1.7 }}>
                                Unlike many other countries, Lithuania issues the Schengen residence permit before you even reach the country. This means you arrive with full legal status — no additional steps required upon landing.
                            </Typography>
                        </Box>
                    </Paper>

                    {/* Step-by-step */}
                    <Grid container spacing={{ xs: 1.5, md: 2 }}>
                        {visaSteps.map((step, i) => (
                            <Grid item xs={12} sm={6} md={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Chip label={step.step} size="small" color="primary" sx={{ fontWeight: 800, fontSize: '0.7rem', height: 22 }} />
                                        <Box sx={{ p: 0.75, borderRadius: 1.5, bgcolor: 'rgba(20,184,166,0.1)' }}>{step.icon}</Box>
                                    </Box>
                                    <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{step.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' }, lineHeight: 1.7 }}>{step.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Required documents */}
                    <Box sx={{ mt: { xs: 2.5, md: 3 } }}>
                        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5, fontSize: { xs: '0.9rem', md: '1rem' } }}>Required Documents</Typography>
                        <Grid container spacing={{ xs: 1, md: 1.5 }}>
                            {requiredDocs.map((doc, i) => (
                                <Grid item xs={12} sm={6} key={i}>
                                    <Box sx={{ display: 'flex', gap: 1.2, alignItems: 'center' }}>
                                        <CheckCircleIcon color="primary" sx={{ fontSize: 15, flexShrink: 0 }} />
                                        <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{doc}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Box>

                {/* ── WHY LITHUANIA ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Lithuania?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyLithuania.map((reason, i) => (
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
                        Ready to Study in Lithuania?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        EU-recognized degrees, affordable fees, and your Schengen permit before you even board the plane.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.studyinlithuania.lt/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Study in Lithuania Portal
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
