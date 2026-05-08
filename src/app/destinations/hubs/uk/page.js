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
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkIcon from '@mui/icons-material/Work';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LanguageIcon from '@mui/icons-material/Language';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'UG Tuition', value: '£12k–38k+' },
    { label: "Master's Tuition", value: '£15k–45k+' },
    { label: 'Living Cost', value: '£900–1,500/mo' },
    { label: 'Term Work', value: '20 hrs/week' },
    { label: 'Post-Study Work', value: '2–3 years' },
    { label: 'IHS Fee', value: '£776/yr' },
];

const tuitionFees = [
    { level: 'Undergraduate (UG)', fee: '£12,000 – £38,000+' },
    { level: "Postgraduate (Master's)", fee: '£15,000 – £45,000+' },
    { level: 'MBA', fee: '£20,000 – £60,000+' },
    { level: 'PhD / Research', fee: '£18,000 – £35,000+' },
];

const livingCosts = [
    { city: 'London', cost: '£1,200 – £1,500' },
    { city: 'Manchester / Birmingham', cost: '£900 – £1,300' },
    { city: 'Edinburgh', cost: '£950 – £1,400' },
];

const popularUniversities = [
    { name: 'University of Oxford', badge: 'World #1', note: 'Research excellence & global prestige' },
    { name: 'University of Cambridge', badge: 'World #2', note: 'STEM & humanities powerhouse' },
    { name: 'University College London (UCL)', badge: 'Russell Group', note: 'London-based, highly international' },
    { name: 'Imperial College London', badge: 'Russell Group', note: 'Science, engineering & medicine' },
    { name: 'University of Edinburgh', badge: 'Russell Group', note: 'Scotland\'s flagship university' },
    { name: 'University of Manchester', badge: 'Russell Group', note: 'Research & industry links' },
    { name: 'University of Bristol', badge: 'Russell Group', note: 'Strong arts, science & engineering' },
    { name: 'University of Glasgow', badge: 'Russell Group', note: 'Scotland\'s oldest university' },
    { name: 'University of Leeds', badge: 'Russell Group', note: 'Large campus, diverse programmes' },
    { name: 'Durham University', badge: 'Russell Group', note: 'Collegiate system, high rankings' },
    { name: 'London School of Economics (LSE)', badge: 'Specialist', note: 'Social sciences & economics leader' },
    { name: 'University of Liverpool', badge: 'Russell Group', note: 'Strong in medicine & sciences' },
    { name: 'University of Greenwich', badge: 'London', note: 'Business, engineering & computing' },
    { name: 'Ulster University', badge: 'Northern Ireland', note: 'Applied research & career focus' },
    { name: 'Bangor University', badge: 'Wales', note: 'Affordable & internationally diverse' },
    { name: 'De Montfort University (DMU)', badge: 'Leicester', note: 'Creative arts & business focus' },
    { name: 'Cardiff University', badge: 'Russell Group', note: "Wales' leading research university" },
    { name: 'The University of Law', badge: 'Specialist', note: 'Dedicated law & legal programmes' },
];

const programFields = ['Business', 'Engineering', 'Computer Science', 'Health Sciences', 'Psychology', 'Law', 'Arts', 'Social Sciences', 'MBA', 'Data Science', 'Finance', 'Architecture'];

const ugRequirements = [
    'Completed high school or equivalent (12 years)',
    'Minimum average 60%–80%+ (varies by university & course)',
    'Personal Statement (SOP)',
    'English proficiency: IELTS / TOEFL / PTE / Duolingo',
    'Academic references (some universities)',
];

const pgRequirements = [
    'Recognised Bachelor\'s degree (minimum 55%–70%)',
    'Strong Statement of Purpose (SOP)',
    'Updated CV / academic résumé',
    'Two letters of recommendation',
    'English proficiency: IELTS 6.0–7.0 or equivalent',
    'Research proposal (for PhD / research programmes)',
];

const languageTests = [
    { test: 'IELTS Academic', score: '6.0 – 7.0' },
    { test: 'TOEFL iBT', score: '72 – 100' },
    { test: 'PTE Academic', score: '50 – 70' },
    { test: 'Duolingo English Test', score: 'Accepted at many universities' },
];

const visaDocs = [
    'Valid CAS (Confirmation of Acceptance for Studies) from your university',
    'Bank statements showing required funds (held for at least 28 days)',
    'Valid passport',
    'English language test results',
    'Visa application fee',
    'Immigration Health Surcharge (IHS) — £776 per year',
    'TB test certificate (if required for your country)',
];

const scholarships = [
    { name: 'Chevening Scholarship', detail: 'Fully-funded — covers tuition, living stipend & flights. Highly competitive, for future leaders.' },
    { name: 'Commonwealth Scholarship', detail: 'For eligible Commonwealth countries — covers tuition, travel & stipend.' },
    { name: 'University Merit Awards*', detail: 'Need or merit-based tuition fee reductions offered directly by universities.' },
];

const whyUK = [
    'Globally recognised degrees accepted worldwide',
    'Wide range of programmes in every discipline',
    'Shorter degree durations than many countries (3-yr UG, 1-yr PG)',
    'Post-study Graduate Route: 2 years (UG/PG), 3 years (PhD)',
    '20 hrs/week part-time work during term',
    'Access to world-ranked research institutions',
    'Rich multicultural environment & student life',
    'Multiple intakes: September, January & some May starts',
];

const faqs = [
    {
        q: 'When are the main intakes for UK universities?',
        a: 'The main intake is September/October, which covers most programmes. A secondary January/February intake is available for some courses, and a limited number of courses offer a May/summer start. It is best to apply 4–6 months before your intended start date.',
    },
    {
        q: 'How much does it cost to study in the UK?',
        a: "Undergraduate tuition ranges from £12,000–£38,000+ per year. Postgraduate Master's programmes cost £15,000–£45,000+, and MBAs range from £20,000–£60,000+. Medicine, Veterinary, and specialist programmes can exceed £40,000 annually. Living costs range from £900–£1,500 per month depending on the city.",
    },
    {
        q: 'How much money do I need to show for a UK Student Visa?',
        a: 'You must show funds to cover your tuition fees plus living costs — approximately £1,529/month if studying in London, or £1,171/month outside London. Your bank statement must show these funds have been held for at least 28 consecutive days before your visa application date.',
    },
    {
        q: 'Can I work while studying in the UK?',
        a: 'Yes. International students with a valid Student Visa can work up to 20 hours per week during term time. During official university vacations, you can work full-time. This helps with living costs, though earnings alone typically do not cover full tuition fees.',
    },
    {
        q: 'What is the Graduate Route (Post-Study Work)?',
        a: 'The Graduate Route allows international students to remain in the UK after graduation to work or look for work: 2 years for Bachelor\'s and Master\'s graduates, and 3 years for PhD graduates. This is valid for 2026 intakes, though rules may evolve in 2027.',
    },
    {
        q: 'Is Duolingo accepted by UK universities?',
        a: 'Yes, many UK universities now accept the Duolingo English Test as an alternative to IELTS/TOEFL/PTE. Acceptance and required scores vary by institution and programme — always confirm directly with your target university.',
    },
    {
        q: 'How long does a UK Student Visa take to process?',
        a: 'UK Student Visa processing typically takes 3–8 weeks. You should apply at least 3 months before your course start date to allow adequate time and account for any delays.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInUK() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in the United Kingdom
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        One of the world&apos;s top study destinations — globally recognised degrees, world-ranked universities, part-time work rights, and a 2–3 year post-study Graduate Route.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['World-Ranked Universities', '20 hrs/week Work Rights', '2–3 yr Graduate Route', 'Multiple Intakes', 'Shorter Degree Durations'].map((tag) => (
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

                {/* ── INTAKES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 2, md: 3 } }}>
                        <CalendarMonthIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            University Intakes
                        </Typography>
                    </Box>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { intake: 'September / October', tag: 'Main Intake', desc: 'The primary intake for most programmes across all UK universities. The largest cohort and widest course selection.', highlight: true },
                            { intake: 'January / February', tag: 'Secondary Intake', desc: 'Available for select courses at many universities. A good alternative if you missed the September round.', highlight: false },
                            { intake: 'May / Summer', tag: 'Limited Intake', desc: 'Only a small number of programmes offer a May or summer start. Confirm availability with your institution.', highlight: false },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: item.highlight ? 'primary.main' : 'divider', bgcolor: item.highlight ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    <Chip label={item.tag} size="small" color={item.highlight ? 'primary' : 'default'} sx={{ mb: 1.5, fontSize: '0.7rem' }} />
                                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>{item.intake}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{item.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            💡 <strong>Tip:</strong> Apply at least <strong>4–6 months</strong> before your intended start date to allow sufficient time for offers, document preparation, and visa processing.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Top Universities in the UK
                    </Typography>
                    <UniCarousel universities={popularUniversities} />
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
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Fees &amp; Cost of Living
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Tuition table */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Annual Tuition Fees</Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Level</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Approx. Fee (GBP)</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {tuitionFees.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)', color: 'text.secondary' }}>{row.level}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.78rem', md: '0.85rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.fee}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1.5, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                                    * Medicine, Veterinary, and specialist programmes may exceed £40,000/yr. Fees vary by institution, subject &amp; ranking.
                                </Typography>
                            </Paper>
                        </Grid>

                        {/* Living costs */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Monthly Living Costs by City</Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>City</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Monthly Cost</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {livingCosts.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ color: 'text.secondary', fontSize: { xs: '0.78rem', md: '0.85rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.city}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.78rem', md: '0.85rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.cost}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.08)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>Total per Month</Typography>
                                        <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' } }}>£900 – £1,500</Typography>
                                    </Box>
                                </Paper>
                                <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                                    * London is typically the most expensive city. Costs include accommodation, food, transport &amp; miscellaneous.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Bank Statement Note */}
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Bank Statement:</strong> Must show £1,529/month for London or £1,171/month outside London (covering 9 months). Funds must be held for at least <strong>28 consecutive days</strong> before the visa application date.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── WORK OPPORTUNITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Work Opportunities
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { label: 'During Term', hours: '20 hrs/week', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'On-campus or off-campus work permitted' },
                            { label: 'During Holidays', hours: 'Full-time', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'Unlimited hours during official university vacations' },
                            { label: 'Graduate Route', hours: '2–3 Years', icon: <TrendingUpIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'UG/PG: 2 yrs · PhD: 3 yrs post-study work visa' },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    {item.icon}
                                    <Typography variant="h4" fontWeight={900} color="primary" sx={{ mt: 1, fontSize: { xs: '1.5rem', md: '2rem' } }}>{item.hours}</Typography>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ mt: 0.5, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.label}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }}>{item.sub}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            💡 <strong>Graduate Route:</strong> After completing your degree, you can stay in the UK for 2 years (UG/PG) or 3 years (PhD) to work, switch jobs freely, or seek employment — without needing a sponsoring employer.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── ADMISSION REQUIREMENTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Admission Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* UG Requirements */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}><SchoolIcon color="primary" /></Box>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Undergraduate (UG)</Typography>
                                </Box>
                                <List dense disablePadding>
                                    {ugRequirements.map((req, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.4 }}>
                                            <ListItemIcon sx={{ minWidth: 26 }}><CheckCircleIcon color="primary" sx={{ fontSize: 15 }} /></ListItemIcon>
                                            <ListItemText primary={req} primaryTypographyProps={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>

                        {/* PG Requirements */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}><AccountBalanceIcon color="primary" /></Box>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Postgraduate (PG)</Typography>
                                </Box>
                                <List dense disablePadding>
                                    {pgRequirements.map((req, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.4 }}>
                                            <ListItemIcon sx={{ minWidth: 26 }}><CheckCircleIcon color="primary" sx={{ fontSize: 15 }} /></ListItemIcon>
                                            <ListItemText primary={req} primaryTypographyProps={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Language Tests */}
                    <Box sx={{ mt: { xs: 3, md: 4 } }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2, fontSize: { xs: '0.95rem', md: '1.05rem' } }}>English Language Requirements</Typography>
                        <Grid container spacing={{ xs: 1.5, md: 2 }}>
                            {languageTests.map((lang, i) => (
                                <Grid item xs={12} sm={6} md={3} key={i}>
                                    <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <LanguageIcon color="primary" sx={{ fontSize: { xs: 20, md: 22 }, flexShrink: 0 }} />
                                        <Box>
                                            <Typography variant="body2" fontWeight={700} sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{lang.test}</Typography>
                                            <Typography variant="caption" color="primary" fontWeight={600} sx={{ fontSize: { xs: '0.72rem', md: '0.78rem' } }}>{lang.score}</Typography>
                                        </Box>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                        <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.2, md: 1.5 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '3px solid', borderColor: 'primary.light' }}>
                            <Typography variant="caption" sx={{ fontSize: { xs: '0.72rem', md: '0.78rem' } }}>
                                Language test requirements vary by programme and institution. Always verify directly with your target university.
                            </Typography>
                        </Paper>
                    </Box>
                </Box>

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa &amp; Immigration
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        After receiving your university offer and CAS number, apply for a <strong>UK Student Visa</strong> through UKVI (UK Visas and Immigration).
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
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Key Visa Facts</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                                    {[
                                        { label: 'Visa Name', value: 'UK Student Visa (Tier 4)' },
                                        { label: 'Processing Time', value: '3 – 8 weeks' },
                                        { label: 'Apply From', value: '6 months before course start' },
                                        { label: 'IHS (Health Surcharge)', value: '£776 per year of study' },
                                        { label: 'Biometrics', value: 'Required at Visa Application Centre' },
                                    ].map((item, i) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 0.5 }}>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.label}</Typography>
                                                <Typography variant="body2" fontWeight={700} color="primary.main" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.value}</Typography>
                                            </Box>
                                            {i < 4 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── SCHOLARSHIPS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 3, md: 5 } }}>
                        <EmojiEventsIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            Scholarships
                        </Typography>
                    </Box>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {scholarships.map((s, i) => (
                            <Grid item xs={12} md={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                                        <EmojiEventsIcon color="primary" sx={{ fontSize: { xs: 18, md: 20 }, flexShrink: 0 }} />
                                        <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.88rem', md: '0.95rem' } }}>{s.name}</Typography>
                                    </Box>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{s.detail}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 2, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                        * Awarded at the discretion of the institute. Terms and conditions apply.
                    </Typography>
                </Box>

                {/* ── WHY UK ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose the UK?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyUK.map((reason, i) => (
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
                        Ready to Study in the UK?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        World-class education, a 2–3 year post-study work visa, and globally recognised degrees — let us guide you through every step.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.gov.uk/student-visa" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            UK Student Visa Info
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
