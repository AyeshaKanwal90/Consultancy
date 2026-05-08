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
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkIcon from '@mui/icons-material/Work';
import LanguageIcon from '@mui/icons-material/Language';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: "Bachelor's Tuition", value: '€1k–3k/yr' },
    { label: "Master's Tuition", value: '€1.5k–10k/yr' },
    { label: 'Living Cost', value: '€530–1,010/mo' },
    { label: 'Term Work Rights', value: '~20 hrs/week' },
    { label: 'Application Fee', value: '€50–€150' },
    { label: 'Student Wage', value: '€5–8/hr' },
];

const universities = [
    { name: 'Middle East Technical University (METU)', note: 'Top-ranked public university – Ankara', badge: 'Top Ranked' },
    { name: 'Koç University', note: 'Prestigious private research university – Istanbul', badge: 'Research' },
    { name: 'Boğaziçi University', note: 'Internationally acclaimed – Istanbul', badge: 'Research' },
    { name: 'Istanbul Technical University', note: 'Engineering & technology focus – Istanbul', badge: 'Tech' },
    { name: 'Sabancı University', note: 'Leading foundation university – Istanbul', badge: 'Foundation' },
    { name: 'Bilkent University', note: 'First private university in Turkey – Ankara', badge: 'Foundation' },
    { name: 'Hacettepe University', note: 'Strong health & sciences – Ankara', badge: 'Public' },
    { name: 'İzmir Institute of Technology', note: 'Science & engineering specialisation – İzmir', badge: 'Tech' },
];

const eduTypes = [
    {
        type: 'Public Universities',
        icon: <AccountBalanceIcon color="primary" />,
        points: [
            'Government-funded with very low tuition fees',
            "Offer Bachelor's, Master's, and PhD programs",
            'Strong academic reputation in Turkey and globally',
        ],
    },
    {
        type: 'Foundation / Private Universities',
        icon: <SchoolIcon color="primary" />,
        points: [
            'More English-taught programs available',
            'Modern facilities and research opportunities',
            'Scholarships can offset higher tuition fees',
        ],
    },
];

const programFields = ['Business', 'Engineering', 'IT', 'Health Sciences', 'Architecture', 'Social Sciences', 'Law', 'Arts & Humanities'];

const livingCosts = [
    { expense: 'Accommodation', amount: '€200 – €400' },
    { expense: 'Food & Groceries', amount: '€150 – €250' },
    { expense: 'Transport', amount: '€30 – €60' },
    { expense: 'Insurance', amount: '€50 – €100' },
    { expense: 'Miscellaneous', amount: '€100 – €200' },
];

const visaDocs = [
    'Valid passport',
    'Admission letter from university',
    'Bank statement or proof of funds',
    'Passport-sized photos',
    'Completed visa application form',
    'Health / travel insurance',
    'Scholarship or sponsor documents (if applicable)',
    'English proficiency proof (if required)',
];

const scholarships = [
    { name: 'University Scholarships', detail: '50%–100% tuition waivers for eligible international students' },
    { name: 'Turkish Government Scholarships', detail: 'Fully-funded grants covering tuition, accommodation & stipend' },
    { name: 'TÜBİTAK Grants', detail: 'Research funding for postgraduate and PhD students' },
    { name: 'Departmental / Faculty Awards', detail: 'Merit-based awards at programme level' },
];

const whyTurkey = [
    'Very affordable tuition fees – public universities from €1,000/yr',
    "Wide range of English-taught Bachelor's & Master's programmes",
    'Internationally recognised degrees',
    'Strategic location bridging Europe and Asia',
    'Rich cultural heritage and vibrant student life',
    'Strong government & university scholarship support',
    'Part-time work rights during term (~20 hrs/week)',
    'No blocked account required – bank statement accepted',
];

const admissionRequirements = [
    {
        level: "Bachelor's Degree",
        items: [
            'Completed 12 years of schooling',
            'High school transcripts',
            'English proficiency (for English-taught programs)',
            'Maths/science scores (for some majors)',
        ],
    },
    {
        level: "Master's Degree",
        items: [
            "Relevant Bachelor's degree (16 years of education)",
            'Official academic transcripts',
            'CV / academic résumé',
            'Research proposal (some universities)',
            'English proficiency (IELTS / TOEFL or English-medium degree)',
        ],
    },
];

const faqs = [
    {
        q: 'How much does it cost to study in Turkey?',
        a: "Public universities charge as little as €1,000–€3,000 per year for tuition, making Turkey one of the most affordable study destinations in the region. Private / foundation universities range from €6,000–€15,000 per year. Scholarships can reduce or fully eliminate tuition costs.",
    },
    {
        q: 'Is a blocked bank account required for a Turkish student visa?',
        a: 'No. Turkey does not require a blocked account. You typically need a bank statement showing sufficient funds (generally €6,000–€10,000 to cover a year of living costs) or other proof of financial support such as a sponsorship letter.',
    },
    {
        q: 'Can international students work while studying in Turkey?',
        a: 'Yes. International students in Turkey can work part-time (approximately 20 hours per week during term) and full-time during academic breaks, provided they obtain the necessary work permit. Typical hourly wages range from €5–€8, varying by city and job type.',
    },
    {
        q: 'What English language scores are needed for Turkish universities?',
        a: 'Most English-taught programs require IELTS 6.0–6.5 or TOEFL 80–90. Some universities waive the requirement if your prior education was conducted entirely in English.',
    },
    {
        q: 'Are there scholarships available for international students in Turkey?',
        a: 'Yes. Many universities offer merit-based scholarships (50%–100% tuition waivers), and the Turkish Government offers fully-funded scholarships that cover tuition, accommodation, and a monthly stipend. TÜBİTAK provides research grants for postgraduate students.',
    },
    {
        q: 'Which cities in Turkey are best for international students?',
        a: 'Istanbul is the most popular city with the highest number of universities and a vibrant multicultural scene. Ankara, the capital, hosts METU, Bilkent, and Hacettepe. İzmir is a more relaxed coastal city with growing university options — all three offer varying costs of living.',
    },
];

const MOBILE_FAQ_LIMIT = 3;

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInTurkey() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);

    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in Turkey
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        A rapidly growing study destination bridging Europe and Asia — quality education at affordable costs, English-taught programmes, rich culture, and strong scholarship support.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['Affordable Tuition', 'English-Taught Programs', '~20 hrs/week Work Rights', 'Strong Scholarships', 'Europe + Asia'].map((tag) => (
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
                                    <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }, mb: 0.5 }}>{item.value}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' } }}>{item.label}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── EDUCATION SYSTEM ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education System in Turkey
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {eduTypes.map((edu, i) => (
                            <Grid item xs={6} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', display: { xs: 'none', sm: 'flex' } }}>{edu.icon}</Box>
                                        <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.78rem', sm: '0.9rem', md: '1rem' } }}>{edu.type}</Typography>
                                    </Box>
                                    <List dense disablePadding>
                                        {edu.points.map((p, j) => (
                                            <ListItem key={j} sx={{ px: 0, py: 0.3 }}>
                                                <ListItemIcon sx={{ minWidth: { xs: 20, md: 26 } }}><CheckCircleIcon color="primary" sx={{ fontSize: { xs: 13, md: 15 } }} /></ListItemIcon>
                                                <ListItemText primary={p} primaryTypographyProps={{ fontSize: { xs: '0.72rem', md: '0.875rem' } }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Admission requirements */}
                    <Box sx={{ mt: { xs: 2, md: 4 } }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5, fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
                            Programme Eligibility
                        </Typography>
                        <Grid container spacing={{ xs: 2, md: 3 }}>
                            {admissionRequirements.map((req, i) => (
                                <Grid item xs={6} sm={6} key={i}>
                                    <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                        <Typography variant="subtitle2" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.75rem', md: '0.9rem' } }}>
                                            {req.level}
                                        </Typography>
                                        <List dense disablePadding>
                                            {req.items.map((item, j) => (
                                                <ListItem key={j} sx={{ px: 0, py: 0.2 }}>
                                                    <ListItemIcon sx={{ minWidth: { xs: 18, md: 24 } }}><CheckCircleIcon color="primary" sx={{ fontSize: { xs: 12, md: 14 } }} /></ListItemIcon>
                                                    <ListItemText primary={item} primaryTypographyProps={{ fontSize: { xs: '0.68rem', md: '0.85rem' } }} />
                                                </ListItem>
                                            ))}
                                        </List>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Top Universities in Turkey
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={universities.map((uni, i) => (
                            <Paper elevation={0} className="card-lift" sx={{ p: { xs: 1.5, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.78rem', md: '0.95rem' } }}>{uni.name}</Typography>
                                    <Chip label={uni.badge} size="small" color="primary" sx={{ fontSize: '0.6rem', height: 20, flexShrink: 0 }} />
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.72rem', md: '0.82rem' } }}>{uni.note}</Typography>
                            </Paper>
                        ))}
                    />
                    <Paper elevation={0} sx={{ mt: { xs: 1.5, md: 3 }, p: { xs: 2, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1.5 }}>Available Fields of Study</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {programFields.map((f) => (
                                <Chip key={f} label={f} size="small" variant="outlined" color="primary" sx={{ fontSize: { xs: '0.68rem', md: '0.75rem' } }} />
                            ))}
                        </Box>
                    </Paper>
                </Box>

                {/* ── FEES & COSTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Fees & Cost of Living
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Tuition */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Tuition Fees</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                    {[
                                        { label: 'Application Fee', value: '€50 – €150', sub: 'Per university (some centralised via ÖSYM)' },
                                        { label: "Bachelor's – Public", value: '€1,000 – €3,000 /yr', sub: 'Low-cost government universities' },
                                        { label: "Bachelor's – Private", value: '€6,000 – €15,000 /yr', sub: 'Foundation / private institutions' },
                                        { label: "Master's Programs", value: '€1,500 – €10,000 /yr', sub: 'Varies by university & programme' },
                                    ].map((row, i) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1 }}>
                                                <Box>
                                                    <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }}>{row.label}</Typography>
                                                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: { xs: '0.65rem', md: '0.72rem' } }}>{row.sub}</Typography>
                                                </Box>
                                                <Typography variant="subtitle1" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{row.value}</Typography>
                                            </Box>
                                            {i < 3 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>

                        {/* Living costs table */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Monthly Living Costs</Typography>
                                <Table size="small">
                                    <TableBody>
                                        {livingCosts.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ color: 'text.secondary', fontSize: { xs: '0.78rem', md: '0.85rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.expense}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.78rem', md: '0.85rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.amount}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.08)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>Total per Month</Typography>
                                        <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' } }}>€530 – €1,010</Typography>
                                    </Box>
                                </Paper>
                                <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                                    * Costs vary by city — Istanbul is typically higher than Ankara or İzmir
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Bank statement note */}
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Financial Proof:</strong> A bank statement showing approximately €6,000–€10,000 is typically sufficient. Turkey does <strong>not</strong> require a blocked account — a regular bank statement or proof of funds is accepted.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── WORK OPPORTUNITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Work Opportunities
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {[
                            { label: 'During Term', hours: '~20 hrs/week', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 26, md: 40 } }} />, sub: 'Part-time work with work permit' },
                            { label: 'During Breaks', hours: 'Full-time', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 26, md: 40 } }} />, sub: 'Full-time permitted during academic holidays' },
                            { label: 'Average Wage', hours: '€5–8/hr', icon: <AccountBalanceIcon color="primary" sx={{ fontSize: { xs: 26, md: 40 } }} />, sub: 'Varies by city and job type' },
                        ].map((item, i) => (
                            <Grid item xs={6} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    {item.icon}
                                    <Typography variant="h5" fontWeight={900} color="primary" sx={{ mt: 0.5, fontSize: { xs: '1.1rem', md: '2rem' } }}>{item.hours}</Typography>
                                    <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 0.25, fontSize: { xs: '0.75rem', md: '0.95rem' } }}>{item.label}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.65rem', md: '0.75rem' } }}>{item.sub}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── SCHOLARSHIPS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Scholarships & Funding
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={240}
                        desktopGrid={{ xs: 12, sm: 6, md: 6, spacing: 2 }}
                        items={scholarships.map((s, i) => (
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                                    <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 18, md: 20 }, flexShrink: 0, mt: 0.2 }} />
                                    <Box>
                                        <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{s.name}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, mt: 0.5 }}>{s.detail}</Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        ))}
                    />
                    <Paper elevation={0} sx={{ mt: { xs: 1.5, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Tip:</strong> Apply directly to university scholarship programmes, contact professors for research assistant positions, and submit a strong motivation letter + academic CV to maximise your chances of funding.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa & Immigration
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 2, md: 4 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        After receiving your admission letter, apply for a <strong>Turkish Student Visa</strong> at the Turkish Embassy or Consulate in your home country before travelling.
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        <Grid item xs={12} md={6}>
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
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>English Language Requirements</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 1 }}>
                                    {[
                                        { test: 'IELTS', score: '6.0 – 6.5' },
                                        { test: 'TOEFL', score: '80 – 90 (iBT)' },
                                        { test: 'Bilingual Programs', score: 'English + Turkish available' },
                                    ].map((lang, i) => (
                                        <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <LanguageIcon color="primary" sx={{ fontSize: 16 }} />
                                                <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{lang.test}</Typography>
                                            </Box>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{lang.score}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                                <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.2, md: 1.5 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '3px solid', borderColor: 'primary.light' }}>
                                    <Typography variant="caption" sx={{ fontSize: { xs: '0.72rem', md: '0.78rem' } }}>
                                        Language tests may be waived if prior education was completed in English. Many programs are also available in Turkish or both languages.
                                    </Typography>
                                </Paper>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WHY TURKEY ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Turkey?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyTurkey.map((reason, i) => (
                            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 16, md: 20 }, flexShrink: 0, mt: 0.1 }} />
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.875rem' }, lineHeight: 1.6 }}>{reason}</Typography>
                            </Box>
                        ))}
                    />
                </Box>

                {/* ── FAQs ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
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
                    {/* Show more / less toggle — mobile only */}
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
                        Ready to Study in Turkey?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Affordable education, rich culture, and strong scholarships — let us guide you through admissions and visa.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.studyinturkey.gov.tr/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore More About Study in Turkey
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
