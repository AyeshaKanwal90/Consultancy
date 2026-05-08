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
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkIcon from '@mui/icons-material/Work';
import HomeIcon from '@mui/icons-material/Home';
import LanguageIcon from '@mui/icons-material/Language';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: "Bachelor's Tuition", value: '€10k–25k/yr' },
    { label: "Master's Tuition", value: '€11k–28k/yr' },
    { label: 'Living Cost', value: '€1,100–1,850/mo' },
    { label: 'Term Work Rights', value: '20 hrs/week' },
    { label: 'Holiday Work', value: '40 hrs/week' },
    { label: 'Min. Student Wage', value: '€10–12/hr' },
];

const universities = [
    { name: 'Trinity College Dublin', note: 'Oldest & most prestigious', badge: 'Top Ranked' },
    { name: 'University College Dublin', note: 'Large research university', badge: 'Research' },
    { name: 'University College Cork', note: 'Strong sciences & humanities', badge: 'Research' },
    { name: 'National University of Ireland Galway', note: 'Multicultural & internationally acclaimed', badge: 'Research' },
    { name: 'ATU (Atlantic Technological University)', note: 'Practical, industry-connected programs', badge: 'Applied' },
    { name: 'Technological University Dublin', note: 'Focus on technology & employability', badge: 'Tech' },
];

const eduTypes = [
    {
        type: 'Universities',
        icon: <AccountBalanceIcon color="primary" />,
        points: [
            'Research-intensive and globally ranked',
            "Offer Bachelor's, Master's, and PhD programs",
            'Widely recognized worldwide',
        ],
    },
    {
        type: 'Technological Universities & Institutes',
        icon: <SchoolIcon color="primary" />,
        points: [
            'Practical and industry-connected programs',
            'Strong focus on employability',
            'Many courses taught in English',
        ],
    },
];

const programFields = ['Business', 'Engineering', 'IT', 'Health Sciences', 'Humanities', 'Law', 'Social Sciences'];

const livingCosts = [
    { expense: 'Accommodation', amount: '€500 – €900' },
    { expense: 'Food & Groceries', amount: '€200 – €300' },
    { expense: 'Transport', amount: '€100 – €150' },
    { expense: 'Insurance', amount: '€100 – €200' },
    { expense: 'Miscellaneous', amount: '€200 – €300' },
];

const visaDocs = [
    'Valid passport',
    'Admission / acceptance letter',
    'Bank statement / financial proof (last 3 months)',
    'Health insurance',
    'English language proficiency proof',
];

const whyIreland = [
    'English-speaking country — no language barrier',
    'World-recognized, globally ranked degrees',
    '20 hrs/week during term + 40 hrs/week during holidays',
    'Safe and multicultural society',
    'Good post-study work opportunities',
    'Strong industry connections',
    'Welcoming international student environment',
    'Flexible English language test options (IELTS / TOEFL / PTE)',
];

const faqs = [
    {
        q: 'What are the tuition fees for studying in Ireland?',
        a: "Bachelor's programs range from €10,000–€25,000 per year, and Master's programs from €11,000–€28,000 per year, depending on the course and university. Ireland's fees are higher than some EU countries, but the quality of education and global recognition are strong.",
    },
    {
        q: 'How much money do I need to show for an Irish student visa?',
        a: 'You must show proof of funds covering tuition (1 year) plus living expenses of approximately €7,000–€10,000 per year. The bank statement must be recent (last 3 months) and funds must be easily accessible.',
    },
    {
        q: 'How many hours can I work as a student in Ireland?',
        a: 'International students can work 20 hours per week during term time and 40 hours per week during holidays. Work can be on-campus or off-campus, with a minimum student wage of approximately €10–12 per hour.',
    },
    {
        q: 'Is an interview required for the Irish student visa?',
        a: 'Some applicants may be asked to attend a visa interview as part of the immigration process. Requirements can vary based on the applicant\'s country of residence and individual circumstances.',
    },
    {
        q: 'What English language tests are accepted by Irish universities?',
        a: 'Most universities accept IELTS (6.0–6.5), TOEFL, and PTE. Some programs may waive the language requirement if your previous education was conducted entirely in English.',
    },
    {
        q: 'Which city in Ireland has the highest cost of living?',
        a: 'Dublin is generally the most expensive city in Ireland for students, particularly for accommodation. Other cities like Cork and Galway tend to be more affordable while still offering excellent university options.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInIreland() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in Ireland
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        A top English-speaking study destination in Europe — world-ranked universities, part-time work rights, and strong post-study career opportunities in a welcoming, multicultural environment.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['English-Speaking Country', '20 hrs/week Work Rights', 'World-Recognized Degrees', 'Multicultural & Safe'].map((tag) => (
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
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education System
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {eduTypes.map((edu, i) => (
                            <Grid item xs={6} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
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
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Top Universities in Ireland
                    </Typography>
                    <UniCarousel universities={universities} />
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 2, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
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
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Fees & Cost of Living
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Tuition */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Tuition Fees</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                    {[
                                        { label: 'Application Fee', value: '€50 – €100', sub: 'Varies by university' },
                                        { label: "Bachelor's Programs", value: '€10,000 – €25,000 /yr', sub: 'Depends on course & institution' },
                                        { label: "Master's Programs", value: '€11,000 – €28,000 /yr', sub: 'Depends on course & institution' },
                                    ].map((row, i) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1 }}>
                                                <Box>
                                                    <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.82rem', md: '0.9rem' } }}>{row.label}</Typography>
                                                    <Typography variant="caption" color="text.disabled" sx={{ fontSize: { xs: '0.65rem', md: '0.72rem' } }}>{row.sub}</Typography>
                                                </Box>
                                                <Typography variant="subtitle1" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{row.value}</Typography>
                                            </Box>
                                            {i < 2 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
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
                                        <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' } }}>€1,100 – €1,850</Typography>
                                    </Box>
                                </Paper>
                                <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                                    * Dublin is typically the most expensive city
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Bank statement note */}
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Bank Statement:</strong> Must cover tuition (1 year) + living expenses (€7,000–€10,000/yr). Statement must be recent (last 3 months) with funds easily accessible.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── WORK RIGHTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Work Opportunities
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {[
                            { label: 'During Term', hours: '20 hrs/week', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 26, md: 40 } }} />, sub: 'On-campus or off-campus' },
                            { label: 'During Holidays', hours: '40 hrs/week', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 26, md: 40 } }} />, sub: 'Full-time during academic breaks' },
                            { label: 'Minimum Wage', hours: '€10–12/hr', icon: <AccountBalanceIcon color="primary" sx={{ fontSize: { xs: 26, md: 40 } }} />, sub: 'Depends on job type & employer' },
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

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa & Immigration
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        After receiving your admission letter, apply for an <strong>Irish Study Visa / Permission Stamp</strong> through the Irish immigration authorities.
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
                                        { test: 'TOEFL', score: 'Accepted at most universities' },
                                        { test: 'PTE', score: 'Accepted at most universities' },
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
                                        Tests may be waived if prior education was conducted entirely in English.
                                    </Typography>
                                </Paper>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WHY IRELAND ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Ireland?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyIreland.map((reason, i) => (
                            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 16, md: 20 }, flexShrink: 0, mt: 0.1 }} />
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.875rem' }, lineHeight: 1.6 }}>{reason}</Typography>
                            </Box>
                        ))}
                    />
                </Box>

                {/* ── FAQs ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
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
                        Ready to Study in Ireland?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        World-class education in an English-speaking environment — let us guide you through admissions and visa.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.educationinireland.com/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore More About Study in Ireland
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
