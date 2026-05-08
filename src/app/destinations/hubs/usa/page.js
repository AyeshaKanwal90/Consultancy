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
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'UG Tuition', value: '$49k–$61k+' },
    { label: 'PG Tuition', value: '$48k–$62k+' },
    { label: 'Living Cost', value: '$18k–$30k/yr' },
    { label: 'On-Campus Work', value: '20 hrs/week' },
    { label: 'Post-Study Work', value: 'OPT / STEM OPT' },
    { label: 'Visa Class', value: 'F-1 Student Visa' },
];

const tuitionFees = [
    { university: 'MIT', ug: '$55,000 – $60,000', pg: '$55,000 – $60,000' },
    { university: 'Harvard University', ug: '$50,000 – $57,000', pg: '$48,000 – $58,000' },
    { university: 'Stanford University', ug: '$55,000 – $61,000', pg: '$57,000 – $62,000' },
    { university: 'Caltech', ug: '$53,000 – $60,000', pg: '$52,000 – $60,000' },
    { university: 'Princeton University', ug: '$49,000 – $55,000', pg: '$50,000 – $56,000' },
];

const livingCosts = [
    { category: 'Accommodation', cost: '$10,000 – $16,000' },
    { category: 'Food & Groceries', cost: '$3,000 – $6,000' },
    { category: 'Health Insurance', cost: '$1,500 – $3,000' },
    { category: 'Transport', cost: '$800 – $1,500' },
    { category: 'Personal / Misc', cost: '$1,500 – $3,000' },
];

const topUniversities = [
    { name: 'Massachusetts Institute of Technology (MIT)', badge: 'Top Ranked', note: 'World leader in engineering, science & technology research' },
    { name: 'Harvard University', badge: 'Top Ranked', note: 'Prestigious Ivy League with excellence across all disciplines' },
    { name: 'Stanford University', badge: 'Top Ranked', note: 'Innovation hub in Silicon Valley, globally renowned' },
    { name: 'California Institute of Technology (Caltech)', badge: 'Top Ranked', note: 'Elite science and engineering research institution' },
    { name: 'Princeton University', badge: 'Top Ranked', note: 'Ivy League excellence in research and liberal arts' },
];

const studyAreas = [
    'Engineering & Computer Science',
    'Business & Economics',
    'Law',
    'Health & Medicine',
    'Arts & Social Sciences',
    'Natural Sciences & Research',
];

const ugRequirements = [
    'High school completion / 12 years of education',
    'Strong academic transcript',
    'SAT / ACT (optional at some universities)',
    'IELTS 6.5–7.0 or TOEFL iBT 90–100',
    'Recommendation letters',
    'Personal Statement / Essay',
    'CV (optional for some programmes)',
];

const pgRequirements = [
    "Bachelor's degree from a recognised university",
    'Good CGPA (varies by university and programme)',
    'GRE / GMAT (required for some courses)',
    'IELTS 6.5–7.5 or TOEFL iBT 90–100',
    'Letters of Recommendation',
    'Statement of Purpose (SOP)',
    'CV / Resume',
];

const languageTests = [
    { test: 'IELTS Academic (UG)', score: '6.5 – 7.0' },
    { test: 'IELTS Academic (PG)', score: '6.5 – 7.5' },
    { test: 'TOEFL iBT', score: '90 – 100' },
];

const visaDocs = [
    'Valid passport',
    'Form I-20 from the university',
    'SEVIS fee payment receipt',
    'Visa application (DS-160)',
    'Visa appointment confirmation',
    'Financial proofs (bank statements / sponsor letter)',
    'Academic documents',
    'English proficiency results',
];

const whyUSA = [
    'Globally recognised degrees & world-ranked universities',
    'Cutting-edge research and innovation',
    'High career prospects & industry connections',
    'Multicultural and inclusive environment',
    'OPT and STEM OPT post-study work options',
    'H-1B and Green Card pathways',
    'Wide range of programmes and intakes',
    'Merit & need-based scholarships available',
];

const faqs = [
    {
        q: 'When are the main intakes for US universities?',
        a: 'US universities primarily offer two intakes: Fall (August/September), which is the main intake with the widest course selection, and Spring (January/February), a secondary intake with good availability. Some programmes also offer a limited Summer intake. It is recommended to apply 6–12 months before your intended start date to allow sufficient time for admission review and visa processing.',
    },
    {
        q: 'What are the tuition fees for studying in the USA?',
        a: 'Tuition fees at top US universities range from approximately $48,000 to $62,000 per year for both undergraduate and postgraduate programmes. Medical, MBA, and other professional programmes may carry higher fees. Costs vary significantly by university and chosen field of study.',
    },
    {
        q: 'How much money do I need to show for a US Student Visa (F-1)?',
        a: 'To obtain an F-1 visa, you must demonstrate sufficient funds to cover tuition fees for one academic year, living expenses for one year (estimated at $18,000–$30,000), and health insurance costs. You will need an official bank statement showing the account holder\'s name, sufficient balance, and funds maintained for at least 3–6 months. If sponsored by a family member, their financial documents and sponsor letter must also be included.',
    },
    {
        q: 'Can I work while studying in the USA?',
        a: 'Yes. International students on an F-1 visa are permitted to work on-campus for up to 20 hours per week during term time, and full-time during official breaks. Off-campus work is generally not permitted without specific authorisation.',
    },
    {
        q: 'What is OPT and STEM OPT?',
        a: 'OPT (Optional Practical Training) allows F-1 students to work in their field of study for up to 12 months after graduation. Students who graduate in eligible STEM (Science, Technology, Engineering, Mathematics) fields can apply for a STEM OPT extension of up to 36 months, providing valuable work experience and industry exposure.',
    },
    {
        q: 'What are the English language requirements for US universities?',
        a: 'Undergraduate programmes typically require IELTS 6.5–7.0 or TOEFL iBT 90–100. Postgraduate programmes may require IELTS 6.5–7.5 or TOEFL iBT 90–100. Requirements vary by institution and programme, so always confirm directly with your target university.',
    },
    {
        q: 'What scholarships are available for international students in the USA?',
        a: 'Many top US universities offer merit-based scholarships for academic excellence, need-based financial aid, and university-specific awards. External scholarships such as the Fulbright Programme are also available for international students. Applying early significantly increases your chance of securing financial support.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInUSA() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in the United States
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        One of the world&apos;s top study destinations — globally recognised degrees, cutting-edge research,
                        high career prospects, and a multicultural environment. At Hifan Global Consultant, we provide
                        complete guidance from admission to visa approval — making your US study journey smooth and successful.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['World-Ranked Universities', 'F-1 Student Visa', 'OPT & STEM OPT', 'Fall & Spring Intakes', 'Scholarships Available'].map((tag) => (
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
                            { intake: 'Fall Intake', tag: 'Primary Intake', period: 'August / September', desc: 'The main intake with the widest course selection and the largest student cohort across US universities.', highlight: true },
                            { intake: 'Spring Intake', tag: 'Secondary Intake', period: 'January / February', desc: 'A good secondary intake with reasonable course availability. Ideal for students who miss the Fall round.', highlight: false },
                            { intake: 'Summer Intake', tag: 'Limited Intake', period: 'Varies by programme', desc: 'A limited intake available at select institutions and programmes only.', highlight: false },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: item.highlight ? 'primary.main' : 'divider', bgcolor: item.highlight ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    <Chip label={item.tag} size="small" color={item.highlight ? 'primary' : 'default'} sx={{ mb: 1.5, fontSize: '0.7rem' }} />
                                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>{item.intake}</Typography>
                                    <Typography variant="caption" color="primary" fontWeight={600} sx={{ display: 'block', mb: 1 }}>{item.period}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{item.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Tip:</strong> Apply at least <strong>6–12 months</strong> before your intended intake to allow sufficient time for admission review and visa processing.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── TOP UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 1, md: 2 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Top Universities in the USA
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 5 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        The United States is home to some of the world&apos;s most prestigious and highest-ranked institutions, known for research excellence, innovation, and global employability.
                    </Typography>
                    <UniCarousel universities={topUniversities} />
                    {/* Study Areas */}
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 2, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1.5 }}>Popular Fields of Study</Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {studyAreas.map((f) => (
                                <Chip key={f} label={f} size="small" variant="outlined" color="primary" sx={{ fontSize: { xs: '0.68rem', md: '0.75rem' } }} />
                            ))}
                        </Box>
                    </Paper>
                </Box>

                {/* ── FEES & COSTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Fees &amp; Financial Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Tuition table */}
                        <Grid item xs={12} md={7}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Annual Tuition Fees (USD)</Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>University</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.72rem', md: '0.8rem' }, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Undergraduate</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.72rem', md: '0.8rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Master&apos;s</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {tuitionFees.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)', color: 'text.secondary' }}>{row.university}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.73rem', md: '0.8rem' }, borderColor: 'rgba(255,255,255,0.06)' }}>{row.ug}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.73rem', md: '0.8rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.pg}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1.5, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                                    * Medical, MBA, and other professional programmes may have higher fees.
                                </Typography>
                            </Paper>
                        </Grid>

                        {/* Living costs */}
                        <Grid item xs={12} md={5}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <AttachMoneyIcon color="primary" />
                                    <Typography variant="h6" fontWeight={700} color="primary" sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Annual Cost of Living (USD)</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    {livingCosts.map((item, i) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 0.5 }}>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.category}</Typography>
                                                <Typography variant="body2" fontWeight={700} color="primary.main" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.cost}</Typography>
                                            </Box>
                                            {i < livingCosts.length - 1 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
                                        </Box>
                                    ))}
                                </Box>
                                <Paper elevation={0} sx={{ mt: 2.5, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.08)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                                    <Typography variant="caption" sx={{ fontSize: { xs: '0.72rem', md: '0.78rem' } }}>
                                        <strong>Estimated Total:</strong> $18,000 – $30,000 per year. Costs vary by city and lifestyle.
                                    </Typography>
                                </Paper>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Proof of Funds */}
                    <Paper elevation={0} sx={{ mt: { xs: 3, md: 4 }, p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Proof of Funds / Bank Statement (F-1 Visa)</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            To obtain a US student F-1 visa, you must demonstrate sufficient financial capacity. Your official bank statement must show:
                        </Typography>
                        <Grid container spacing={{ xs: 1.5, md: 2 }}>
                            {[
                                { label: 'Coverage Required', value: 'Tuition + Living + Health Insurance (1 year)' },
                                { label: 'Funds Holding Period', value: 'Minimum 3–6 months' },
                                { label: 'Account Holder', value: 'Student or sponsor\'s name clearly stated' },
                                { label: 'Sponsor Documents', value: 'Sponsor letter + financial proof (if applicable)' },
                            ].map((item, i) => (
                                <Grid item xs={12} sm={6} key={i}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 0.5, p: { xs: 1.2, md: 1.5 }, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.label}</Typography>
                                        <Typography variant="body2" fontWeight={700} color="primary.main" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.value}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Box>

                {/* ── WORK OPPORTUNITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Work Opportunities
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { label: 'During Term', hours: '20 hrs/week', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'On-campus work permitted during term time on F-1 visa' },
                            { label: 'During Breaks', hours: 'Full-time', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'Full-time work allowed during official university breaks' },
                            { label: 'OPT', hours: '12 months', icon: <TrendingUpIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'Optional Practical Training after graduation in your field' },
                            { label: 'STEM OPT', hours: '36 months', icon: <TrendingUpIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'Extended OPT for eligible STEM field graduates' },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={6} md={3} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    {item.icon}
                                    <Typography variant="h4" fontWeight={900} color="primary" sx={{ mt: 1, fontSize: { xs: '1.3rem', md: '1.8rem' } }}>{item.hours}</Typography>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ mt: 0.5, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.label}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }}>{item.sub}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Post-Study Path:</strong> After OPT/STEM OPT, graduates can pursue the <strong>H-1B Work Visa</strong> for industry employment, and may explore <strong>Green Card</strong> pathways through employment or family sponsorship.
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
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Undergraduate (Bachelor&apos;s)</Typography>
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
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Master&apos;s Degree (Postgraduate)</Typography>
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
                                <Grid item xs={12} sm={4} key={i}>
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
                                Language requirements vary by programme and institution. Always verify directly with your target university.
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
                        After receiving your university admission, apply for the <strong>US Student Visa (F-1)</strong> at the US Embassy or Consulate in your country.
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
                                        { label: 'Visa Type', value: 'F-1 Student Visa' },
                                        { label: 'Application Form', value: 'DS-160 (Online)' },
                                        { label: 'SEVIS Fee', value: 'Required before interview' },
                                        { label: 'Visa Interview', value: 'US Embassy / Consulate' },
                                        { label: 'Work Rights (Term)', value: '20 hrs/week on-campus' },
                                        { label: 'Post-Study Work', value: 'OPT (12 months) / STEM OPT (36 months)' },
                                    ].map((item, i, arr) => (
                                        <Box key={i}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 0.5 }}>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.label}</Typography>
                                                <Typography variant="body2" fontWeight={700} color="primary.main" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>{item.value}</Typography>
                                            </Box>
                                            {i < arr.length - 1 && <Divider sx={{ mt: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── SCHOLARSHIPS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Scholarships &amp; Financial Aid
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            {
                                title: 'Merit Scholarships*',
                                desc: 'Awarded based on outstanding academic excellence. Many top US universities offer merit-based awards to attract high-achieving international students.',
                            },
                            {
                                title: 'Need-Based Aid*',
                                desc: 'Financial assistance based on demonstrated financial need. Available at many universities, particularly Ivy League institutions with large endowments.',
                            },
                            {
                                title: 'Fulbright Programme*',
                                desc: 'The US government\'s flagship exchange programme for international students. Highly competitive and covers tuition, living expenses, and travel.',
                            },
                            {
                                title: 'University-Specific Awards*',
                                desc: 'Individual universities offer their own scholarships and fellowships. Eligibility and award values vary — check your target institution\'s financial aid office.',
                            },
                        ].map((s, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.88rem', md: '0.95rem' } }}>{s.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.7 }}>{s.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 2, fontSize: { xs: '0.68rem', md: '0.73rem' } }}>
                        * Awarded at the discretion of the institute. Terms and conditions apply. Applying early significantly increases your chance of securing scholarships.
                    </Typography>
                </Box>

                {/* ── WHY USA ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose the USA?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 3, spacing: 2 }}
                        items={whyUSA.map((reason, i) => (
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
                        Start Your US Study Journey with Hifan Global
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Free eligibility assessment, university selection, SOP and visa support, financial guidance — we are with you every step of the way.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            US F-1 Visa Info
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
