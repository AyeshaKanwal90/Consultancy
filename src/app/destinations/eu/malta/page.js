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
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import HomeIcon from '@mui/icons-material/Home';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const countryFacts = [
    { label: 'Capital City', value: 'Valletta' },
    { label: 'Population', value: '~520,000' },
    { label: 'Official Languages', value: 'English & Maltese' },
    { label: 'Currency', value: 'Euro (€)' },
    { label: 'EU & Schengen', value: 'Full Member' },
    { label: 'Location', value: 'Mediterranean Sea' },
];

const educationLevels = [
    {
        title: 'Foundation Program',
        icon: <SchoolIcon color="primary" fontSize="large" />,
        institute: 'GBS Malta',
        fee: '€5,000',
        detail: "Designed for students who want to bridge the gap between intermediate and bachelor's level education.",
        note: 'Age limit: not more than 24 years',
        highlight: false,
    },
    {
        title: "Bachelor's Degree",
        icon: <AccountBalanceIcon color="primary" fontSize="large" />,
        institute: 'Ascencia Malta (direct admission on basis of Intermediate)',
        fee: '€6,000 / year',
        detail: 'Open to students who have completed Intermediate (FA / FSc / ICS / A-Levels). Direct admission available.',
        note: 'FA / FSc / ICS / A-Levels accepted',
        highlight: true,
    },
    {
        title: "Master's Degree",
        icon: <SchoolIcon color="primary" fontSize="large" />,
        institute: 'Various Maltese Universities',
        fee: '€6,500 – €7,000 / year',
        detail: 'Available for students holding a Bachelor\'s degree. Multiple English-taught programs available.',
        note: 'Bachelor\'s degree required',
        highlight: false,
    },
];

const intakes = [
    { month: 'February', season: 'Winter Intake' },
    { month: 'June', season: 'Summer Intake' },
    { month: 'October', season: 'Autumn Intake' },
];

const visaRequirements = [
    {
        title: 'University Visa Support Letter',
        icon: <SchoolIcon color="primary" />,
        desc: 'A mandatory letter issued by the university. Must be available at the time of visa application.',
        tag: 'Mandatory',
        tagColor: 'error',
    },
    {
        title: 'Accommodation Letter',
        icon: <HomeIcon color="primary" />,
        desc: '1 month paid accommodation is compulsory — cost: €880. Must be submitted with the visa file.',
        tag: 'Mandatory',
        tagColor: 'error',
    },
    {
        title: 'Health Insurance (IHS)',
        icon: <HealthAndSafetyIcon color="primary" />,
        desc: 'Arranged through the university. Cost: €575 for 1 year. Refundable if visa is refused (university-arranged only).',
        tag: '€575 / year',
        tagColor: 'primary',
    },
];

const financialRequirements = [
    'Bank statement of last 3–4 months required',
    'Bank account must be at least 6 months old',
    'Required balance: approximately PKR 4 million',
    'Proof of funds must be clear and verifiable',
];

const whyMalta = [
    'English-taught education — no language barrier',
    'Affordable tuition compared to other EU countries',
    'Strong university support throughout visa process',
    'Simple and transparent application process',
    'EU & Schengen Area access',
    'Safe country with high visa approval rate',
];

const faqs = [
    {
        q: 'Is Malta a good option for Pakistani students?',
        a: 'Yes. Malta is a popular EU destination due to its English-taught programs, affordable tuition, high visa approval rate, and strong university support in the visa process. The total estimated cost is PKR 20–22 lakh.',
    },
    {
        q: 'Is accommodation compulsory for a Malta visa?',
        a: 'Yes. One month of paid accommodation (€880) is mandatory and must be submitted with the visa application. If booked through the university, this amount is refundable in case of visa rejection. Private bookings are NOT refundable.',
    },
    {
        q: 'Is health insurance refundable if the visa is rejected?',
        a: 'Yes — but only if the health insurance (IHS) is arranged through the university at a cost of €575/year. Privately arranged insurance may not be refundable.',
    },
    {
        q: 'How long does it take to receive an offer letter?',
        a: 'The offer letter is typically issued within 2 weeks, provided all documents are complete and submitted correctly.',
    },
    {
        q: 'Does Malta have an embassy in Pakistan?',
        a: 'No. The Malta embassy is not available in Pakistan. Students must travel to Doha, Qatar for biometric submission and interview.',
    },
    {
        q: 'What are the three intakes available in Malta?',
        a: 'Malta universities offer three intakes per year: February, June, and October, providing students with flexibility in their start dates.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInMalta() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}
                    >
                        Study in Malta
                    </Typography>
                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}
                    >
                        A small European island in the Mediterranean — offering English-taught programs, affordable tuition, 3 intakes per year, and one of the most transparent visa processes in the EU.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['English-Taught Programs', '3 Intakes Per Year', 'EU & Schengen Member', 'High Visa Approval Rate'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small" sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── COUNTRY OVERVIEW ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        About Malta
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 2.5, md: 4 }, maxWidth: 680, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                        Malta is a small EU island nation in the Mediterranean Sea, south of Italy. It is a full EU and Schengen member with English as an official language — making it uniquely accessible for international students.
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 2 }}>
                        {countryFacts.map((fact, i) => (
                            <Grid item xs={6} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                                    <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1.1rem' }, mb: 0.5 }}>{fact.value}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.65rem', md: '0.75rem' } }}>{fact.label}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── EDUCATION LEVELS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education Levels Available
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={240}
                        desktopGrid={{ xs: 12, sm: 4, spacing: 2 }}
                        items={educationLevels.map((edu, i) => (
                            <Paper
                                elevation={edu.highlight ? 4 : 0}
                                sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid',
                                    borderColor: edu.highlight ? 'primary.main' : 'divider', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 1 }}
                            >
                                {edu.highlight && (<Chip label="Popular" color="primary" size="small" sx={{ position: 'absolute', top: 8, right: 8, fontSize: '0.6rem', height: 18 }} />)}
                                <Box sx={{ p: 0.75, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', width: 'fit-content' }}>{edu.icon}</Box>
                                <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.82rem', md: '1rem' }, lineHeight: 1.3 }}>{edu.title}</Typography>
                                <Typography variant="h5" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.95rem', md: '1.3rem' } }}>{edu.fee}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.72rem', md: '0.85rem' }, lineHeight: 1.7, flexGrow: 1 }}>{edu.detail}</Typography>
                                <Chip label={edu.note} size="small" variant="outlined" color="primary" sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 18, md: 24 }, alignSelf: 'flex-start', mt: 0.5 }} />
                                <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.62rem', md: '0.72rem' }, fontStyle: 'italic' }}>Via: {edu.institute}</Typography>
                            </Paper>
                        ))}
                    />
                </Box>

                {/* ── INTAKES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2.5, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Intakes in Malta
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 2.5, md: 4 }, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                        Malta universities offer <strong>three intakes every year</strong>, giving students maximum flexibility in their start dates.
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }} justifyContent="center">
                        {intakes.map((intake, i) => (
                            <Grid item xs={4} sm={4} md={3} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                                    <Typography variant="h5" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1rem', sm: '1.3rem', md: '1.6rem' } }}>{intake.month}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.65rem', md: '0.75rem' } }}>{intake.season}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa Process & Requirements
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 2.5, md: 4 }, maxWidth: 680, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                        One of Malta's biggest advantages is that universities <strong>actively support students</strong> in the visa process. There are two mandatory requirements for the visa file:
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {visaRequirements.map((req, i) => (
                            <Grid item xs={12} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{req.icon}</Box>
                                        <Chip label={req.tag} size="small" color={req.tagColor} sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 20, md: 24 } }} />
                                    </Box>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' }, lineHeight: 1.3 }}>{req.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.85rem' }, lineHeight: 1.7, flexGrow: 1 }}>{req.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Accommodation important note */}
                    <Paper elevation={0} sx={{ mt: 3, p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                            <HomeIcon color="primary" sx={{ fontSize: { xs: 20, md: 24 }, flexShrink: 0, mt: 0.2 }} />
                            <Box>
                                <Typography variant="subtitle2" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.85rem', md: '0.9rem' } }}>Important: Accommodation Refund Policy</Typography>
                                <Grid container spacing={1}>
                                    <Grid item xs={12} sm={6}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <CheckCircleIcon color="success" sx={{ fontSize: 16, flexShrink: 0 }} />
                                            <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}><strong>University-booked:</strong> Amount is <strong>refundable</strong> on visa rejection</Typography>
                                        </Box>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <WarningAmberIcon color="warning" sx={{ fontSize: 16, flexShrink: 0 }} />
                                            <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}><strong>Privately booked:</strong> Amount is <strong>NOT refundable</strong></Typography>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Box>
                    </Paper>
                </Box>

                {/* ── FINANCIAL REQUIREMENTS & FEES ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Financial Requirements & Fees
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 5 }}>
                        {/* Bank Statement */}
                        <Grid item xs={12} md={6}>
                            <Typography variant="h5" fontWeight={700} gutterBottom color="primary" sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, mb: 2 }}>Bank Statement Requirements</Typography>
                            <List dense>
                                {financialRequirements.map((req, i) => (
                                    <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 17 }} /></ListItemIcon>
                                        <ListItemText primary={req} primaryTypographyProps={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }} />
                                    </ListItem>
                                ))}
                            </List>
                        </Grid>
                        {/* Cost breakdown */}
                        <Grid item xs={12} md={6}>
                            <Typography variant="h5" fontWeight={700} gutterBottom color="primary" sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, mb: 2 }}>Cost Breakdown</Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                {[
                                    { label: 'Malta Visa Fee', value: '€150' },
                                    { label: 'VFS Service Charges', value: '€170' },
                                    { label: 'Accommodation (1 month)', value: '€880' },
                                    { label: 'Health Insurance (IHS)', value: '€575 / year' },
                                    { label: 'Total Estimated Expenses', value: 'PKR 20–22 lakh', highlight: true },
                                ].map((item, i) => (
                                    <Paper key={i} elevation={0} sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: item.highlight ? 'primary.main' : 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: item.highlight ? 'rgba(20,184,166,0.06)' : 'transparent' }}>
                                        <Typography variant="body2" color={item.highlight ? 'text.primary' : 'text.secondary'} fontWeight={item.highlight ? 700 : 400} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{item.label}</Typography>
                                        <Typography variant="subtitle2" fontWeight={700} color="primary" sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.value}</Typography>
                                    </Paper>
                                ))}
                            </Box>
                            <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, bgcolor: 'rgba(255,152,0,0.08)', borderRadius: 2, borderLeft: '4px solid', borderColor: 'warning.main' }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                                    <WarningAmberIcon color="warning" sx={{ fontSize: 18, flexShrink: 0, mt: 0.1 }} />
                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' }, lineHeight: 1.6, color: 'text.secondary' }}>
                                        <strong>Note:</strong> Visit visa costs are NOT included. As the Malta embassy is not available in Pakistan, students must travel to <strong>Doha, Qatar</strong> for biometric submission and interview.
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WHY MALTA ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Malta?
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 2 }}>
                        {whyMalta.map((reason, i) => (
                            <Grid item xs={12} sm={6} md={4} key={i}>
                                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                                    <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 18, md: 22 }, flexShrink: 0, mt: 0.1 }} />
                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.9rem' }, lineHeight: 1.6 }}>{reason}</Typography>
                                </Box>
                            </Grid>
                        ))}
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
                        Ready to Study in Malta?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Book a free consultation with our Malta specialists — from offer letter to visa file preparation, we handle it all.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.um.edu.mt/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore Malta Universities
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
