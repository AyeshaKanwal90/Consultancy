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
import IconButton from '@mui/material/IconButton';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WorkIcon from '@mui/icons-material/Work';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LanguageIcon from '@mui/icons-material/Language';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Link from 'next/link';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'UG Tuition', value: 'CAD 15k–35k+' },
    { label: "Master's Tuition", value: 'CAD 18k–40k+' },
    { label: 'Living Cost', value: 'CAD 10k–15k/yr' },
    { label: 'Term Work', value: '24 hrs/week' },
    { label: 'Post-Study Work', value: 'Up to 3 Years' },
    { label: 'Visa Type', value: 'Study Permit' },
];

const tuitionFees = [
    { level: 'Undergraduate', fee: 'CAD $15,000 – $35,000+' },
    { level: "Master's", fee: 'CAD $18,000 – $40,000+' },
    { level: 'Engineering / Computer Science', fee: 'CAD $30,000 – $50,000+' },
    { level: 'Law & Medicine', fee: 'CAD $35,000 – $70,000+' },
];

const livingCosts = [
    { item: 'Accommodation', cost: 'CAD 8,000 – 10,000' },
    { item: 'Food & Groceries', cost: 'CAD 3,000 – 6,000' },
    { item: 'Transport', cost: 'CAD 1,000 – 1,500' },
    { item: 'Health Insurance', cost: 'CAD 600 – 900' },
    { item: 'Miscellaneous', cost: 'CAD 1,000 – 2,000' },
];

const topUniversities = [
    { name: 'University of Toronto', badge: 'Ontario', note: 'World-class research university' },
    { name: 'University of British Columbia (UBC)', badge: 'Vancouver', note: 'Top university in Vancouver' },
    { name: 'McGill University', badge: 'Montreal', note: 'Prestigious institution in Montreal' },
    { name: 'McMaster University', badge: 'Ontario', note: 'Leading research university' },
    { name: 'University of Alberta', badge: 'Edmonton', note: 'Major research university in Alberta' },
    { name: 'Université de Montréal', badge: 'Montreal', note: 'Top French-language university' },
    { name: 'University of Waterloo', badge: 'Ontario', note: 'Renowned for Engineering & CS' },
    { name: 'University of Calgary', badge: 'Alberta', note: 'Well-rounded university in Alberta' },
];

const studyAreas = [
    'Arts & Social Sciences',
    'Business & Economics',
    'Engineering & Computer Science',
    'Cybersecurity & Data Science',
    'Law',
    'Health & Medicine',
    'Environmental Science',
    'Mathematics & Architecture',
];

const ugRequirements = [
    'Completion of High School or equivalent (12 years)',
    'Competitive average (often 70%+ recommended)',
    'English proficiency: IELTS / TOEFL / PTE for English-taught programmes',
    'Academic references (some universities)',
    'Statement of Intent / Personal Statement',
];

const pgRequirements = [
    'Relevant Bachelor\'s degree from a recognised institution',
    'Minimum academic score varies by university',
    'English proficiency: IELTS 6.5 or equivalent',
    'Statement of Purpose (SOP) & updated CV',
    'Two letters of recommendation',
    'GMAT / GRE may be required for management or research-based programmes',
];

const languageTests = [
    { test: 'IELTS Academic', score: '6.0 – 7.0 (UG / PG)' },
    { test: 'TOEFL iBT', score: '80 – 100' },
    { test: 'PTE Academic', score: 'Accepted at many universities' },
];

const visaDocs = [
    'Valid passport',
    'Letter of Acceptance (LOA) from a Canadian university',
    'English proficiency test results',
    'Proof of funds (bank statement or GIC)',
    'Passport-size photographs',
    'Visa application form + fees',
    'Any required provincial letters or supplementary forms',
];

const scholarships = [
    { name: 'Vanier Canada Graduate Scholarships', detail: 'CAD $50,000/year for PhD students. One of Canada\'s most prestigious graduate awards.' },
    { name: 'Lester B. Pearson International Scholarship*', detail: 'Covers full tuition & living costs at the University of Toronto. Highly competitive & merit-based.' },
    { name: 'University-Specific Awards*', detail: 'McGill, Waterloo, Alberta, and other universities offer their own merit or need-based scholarships. Availability varies by institution.' },
];

const whyCanada = [
    'High global rankings and academic quality',
    'Safe, multicultural, and student-friendly society',
    'Excellent research and internship opportunities',
    'Post-study work permit (PGWP) up to 3 years',
    'Clear pathways to permanent residency',
    '24 hrs/week work rights during study',
    'Full-time work during winter/summer breaks',
    'Strong student support services',
];

const faqs = [
    {
        q: 'When are the main intakes for Canadian universities?',
        a: 'Canada has three main intakes. The Fall intake (September) is the primary intake with the widest course selection. The Winter intake (January) serves as a secondary intake for many programmes. The Spring/Summer intake (May) is limited to select programmes. Universities typically open applications 6–12 months in advance, so apply as early as possible.',
    },
    {
        q: 'How much does it cost to study in Canada?',
        a: 'Undergraduate tuition ranges from CAD $15,000–$35,000+ per year. Master\'s programmes cost CAD $18,000–$40,000+. Engineering and Computer Science programmes range from CAD $30,000–$50,000+, and Law & Medicine can reach CAD $35,000–$70,000+. Top universities like University of Toronto and UBC tend to be at the higher end of these ranges.',
    },
    {
        q: 'How much money do I need to show for a Canadian Study Permit?',
        a: 'You must demonstrate funds to cover tuition plus a minimum of CAD $20,635 per year for living expenses (for one student, excluding tuition). Bank statements should show funds for 4–6 months. SDS (Student Direct Stream) applicants may use a GIC of CAD $10,000. Your bank statement must clearly show your name, account number, and a genuine and consistent transaction history.',
    },
    {
        q: 'Can I work while studying in Canada?',
        a: 'Yes. International students can work up to 24 hours per week during study terms without needing a separate work permit. During scheduled breaks (winter/summer), you can work full-time. Typical part-time jobs include retail, food service, library work, lab assistant, and tutoring.',
    },
    {
        q: 'What is the Post-Graduation Work Permit (PGWP)?',
        a: 'The PGWP allows international graduates to work in Canada for up to 3 years after completing a full-time programme at a Designated Learning Institution (DLI). This is a key stepping stone toward Canadian Permanent Residency through programmes like Express Entry and Provincial Nominee Programs (PNPs).',
    },
    {
        q: 'What English language scores are required?',
        a: 'For Undergraduate programmes, most universities require IELTS Academic 6.0–6.5 or TOEFL iBT 80+. For Master\'s programmes, the typical requirement is IELTS 6.5 or equivalent PTE score. Exact requirements vary by institution and programme — always verify with your target university.',
    },
    {
        q: 'How early should I apply for a Canadian Study Permit?',
        a: 'Early preparation of 10–12 months before your intended intake is recommended. Processing times for Canadian Study Permits vary, and applying early ensures you have sufficient time for document preparation, visa processing, and pre-departure arrangements.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInCanada() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    const [whyIdx, setWhyIdx] = React.useState(0);
    const whyLen = whyCanada.length;
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in Canada
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        One of the most popular and welcoming destinations for students worldwide — globally ranked universities,
                        excellent research opportunities, strong student support, and clear pathways to work and permanent
                        residency after graduation.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['World-Ranked Universities', '24 hrs/week Work Rights', 'PGWP Up to 3 Years', 'Multiple Intakes', 'PR Pathways Available'].map((tag) => (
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
                                    <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }, mb: 0.5 }}>{item.value}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' } }}>{item.label}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── INTAKES ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 2, md: 3 } }}>
                        <CalendarMonthIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            University Intakes
                        </Typography>
                    </Box>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { intake: 'September', tag: 'Fall — Main Intake', desc: 'The primary intake with the widest course selection and largest cohort across all Canadian universities.', highlight: true },
                            { intake: 'January', tag: 'Winter — Secondary Intake', desc: 'A solid secondary intake available for many programmes. Good for students who miss the September round.', highlight: false },
                            { intake: 'May', tag: 'Spring/Summer — Limited', desc: 'Only select programmes offer a May/summer start. Confirm availability with your target institution.', highlight: false },
                        ].map((item, i) => (
                            <Grid item xs={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: item.highlight ? 'primary.main' : 'divider', bgcolor: item.highlight ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    <Chip label={item.tag} size="small" color={item.highlight ? 'primary' : 'default'} sx={{ mb: 1.5, fontSize: { xs: '0.6rem', md: '0.7rem' }, height: 'auto', '& .MuiChip-label': { whiteSpace: 'normal', lineHeight: 1.3, py: 0.5 } }} />
                                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>{item.intake}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{item.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Apply Early:</strong> Universities open applications <strong>6–12 months</strong> in advance. Early preparation of <strong>10–12 months</strong> before your intake is recommended for best Study Permit timing.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── TOP UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 1, md: 2 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Top Universities in Canada
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 5 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        We assist students in applying to Canada&apos;s leading institutions offering programmes at all levels.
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

                {/* ── FEES & LIVING COSTS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Fees &amp; Cost of Living
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Tuition table */}
                        <Grid item xs={12} sm={6} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Annual Tuition Fees</Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Programme</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Approx. Fee (CAD)</TableCell>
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
                                    * Top universities like University of Toronto and UBC tend to be at the higher end of these ranges.
                                </Typography>
                            </Paper>
                        </Grid>

                        {/* Living costs */}
                        <Grid item xs={12} sm={6} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Annual Living Costs</Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Expense</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.75rem', md: '0.82rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Annual Cost</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {livingCosts.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ color: 'text.secondary', fontSize: { xs: '0.78rem', md: '0.85rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.item}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.78rem', md: '0.85rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.cost}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.08)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>Total per Year</Typography>
                                        <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' } }}>CAD 10,000 – 15,000</Typography>
                                    </Box>
                                </Paper>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* Proof of Funds */}
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Proof of Funds:</strong> You must show tuition fees + a minimum of <strong>CAD $20,635/year</strong> for living expenses. Bank statements should cover 4–6 months. SDS applicants may use a <strong>GIC of CAD $10,000</strong>. Statements must show your name, account number, and a genuine, consistent transaction history.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── WORK OPPORTUNITIES ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Work Opportunities
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { label: 'During Study', hours: '24 hrs/week', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'No separate work permit needed during study term' },
                            { label: 'During Breaks', hours: 'Full-time', icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'Unlimited hours during winter/summer scheduled breaks' },
                            { label: 'Post-Study (PGWP)', hours: 'Up to 3 Years', icon: <TrendingUpIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} />, sub: 'Post-Graduation Work Permit for eligible graduates' },
                        ].map((item, i) => (
                            <Grid item xs={4} key={i}>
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
                            <strong>PGWP to PR:</strong> The Post-Graduation Work Permit is a key stepping stone to Canadian Permanent Residency through Express Entry and Provincial Nominee Programs (PNPs). Typical part-time jobs include retail, food service, library work, lab assistant, and tutoring.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── ADMISSION REQUIREMENTS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Academic Entry Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* UG Requirements */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}><SchoolIcon color="primary" /></Box>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Undergraduate Programmes</Typography>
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
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Master&apos;s / Postgraduate Programmes</Typography>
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
                                <Grid item xs={4} key={i}>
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
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa &amp; Immigration
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                        After receiving your Letter of Acceptance, apply for a <strong>Canada Study Permit</strong> through Immigration, Refugees and Citizenship Canada (IRCC).
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        <Grid item xs={12} sm={6} md={6}>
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
                        <Grid item xs={12} sm={6} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Key Visa Facts</Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                                    {[
                                        { label: 'Permit Name', value: 'Canada Study Permit' },
                                        { label: 'Issued By', value: 'IRCC (Immigration, Refugees & Citizenship Canada)' },
                                        { label: 'Work Rights (During Study)', value: '24 hrs/week' },
                                        { label: 'Work Rights (Breaks)', value: 'Full-time' },
                                        { label: 'Post-Study Work (PGWP)', value: 'Up to 3 years' },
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
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 3, md: 5 } }}>
                        <EmojiEventsIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            Scholarships
                        </Typography>
                    </Box>
                    {/* Horizontal scroll carousel with card pop-up */}
                    <Box
                        sx={{
                            display: 'flex',
                            gap: { xs: 2, md: 3 },
                            overflowX: 'auto',
                            scrollSnapType: 'x mandatory',
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': { display: 'none' },
                            pb: 1,
                        }}
                    >
                        {scholarships.map((s, i) => (
                            <Box
                                key={i}
                                sx={{
                                    minWidth: { xs: '80vw', sm: 300, md: 340 },
                                    scrollSnapAlign: 'start',
                                    flexShrink: 0,
                                    transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                                    transform: 'scale(1)',
                                    '&:hover': {
                                        transform: 'scale(1.03) translateY(-4px)',
                                    },
                                }}
                            >
                                <Paper
                                    elevation={i === 0 ? 4 : 1}
                                    sx={{
                                        p: { xs: 2, md: 3 },
                                        height: '100%',
                                        borderRadius: { xs: 2, md: 3 },
                                        border: '2px solid',
                                        borderColor: i === 0 ? 'primary.main' : 'divider',
                                        bgcolor: i === 0 ? 'rgba(20,184,166,0.06)' : 'background.paper',
                                        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                        '&:hover': {
                                            borderColor: 'primary.main',
                                            boxShadow: '0 8px 24px rgba(20,184,166,0.2)',
                                        },
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                                        <EmojiEventsIcon color="primary" sx={{ fontSize: { xs: 18, md: 20 }, flexShrink: 0 }} />
                                        <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.88rem', md: '0.95rem' } }}>{s.name}</Typography>
                                    </Box>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{s.detail}</Typography>
                                </Paper>
                            </Box>
                        ))}
                    </Box>
                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 2, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                        * Awarded at the discretion of the institute. Terms and conditions apply. Applying early increases your chances of securing merit-based or need-based scholarships.
                    </Typography>
                </Box>

                {/* ── WHY CANADA ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Canada?
                    </Typography>
                    <Box sx={{ position: 'relative' }}>
                        <Grid container spacing={{ xs: 1.5, md: 2 }}>
                            {whyCanada.map((reason, i) => (
                                <Grid item xs={12} sm={6} md={4} key={i}
                                    sx={{ display: { xs: i === whyIdx ? 'block' : 'none', sm: i >= whyIdx && i < whyIdx + 2 ? 'block' : 'none', md: i >= whyIdx && i < whyIdx + 3 ? 'block' : 'none' } }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            gap: 1.5,
                                            alignItems: 'flex-start',
                                            p: { xs: 2, md: 2.5 },
                                            borderRadius: 2,
                                            border: '2px solid',
                                            borderColor: i === whyIdx ? 'primary.main' : 'divider',
                                            bgcolor: i === whyIdx ? 'rgba(20,184,166,0.05)' : 'transparent',
                                            transform: i === whyIdx ? 'translateY(-4px)' : 'none',
                                            boxShadow: i === whyIdx ? '0 6px 20px rgba(20,184,166,0.15)' : 'none',
                                            transition: 'all 0.35s ease',
                                        }}
                                    >
                                        <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 18, md: 20 }, flexShrink: 0, mt: 0.1 }} />
                                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' }, lineHeight: 1.6 }}>{reason}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                        {/* Arrows */}
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 2 }}>
                            <IconButton onClick={() => setWhyIdx((p) => (p - 1 + whyLen) % whyLen)} size="small"
                                sx={{ bgcolor: 'rgba(20,184,166,0.1)', border: '1px solid', borderColor: 'primary.main', '&:hover': { bgcolor: 'primary.main', color: 'white' } }}>
                                <ArrowBackIosNewIcon fontSize="small" />
                            </IconButton>
                            <Typography variant="caption" sx={{ fontWeight: 600, minWidth: 48, textAlign: 'center' }}>
                                {whyIdx + 1} / {whyLen}
                            </Typography>
                            <IconButton onClick={() => setWhyIdx((p) => (p + 1) % whyLen)} size="small"
                                sx={{ bgcolor: 'rgba(20,184,166,0.1)', border: '1px solid', borderColor: 'primary.main', '&:hover': { bgcolor: 'primary.main', color: 'white' } }}>
                                <ArrowForwardIosIcon fontSize="small" />
                            </IconButton>
                        </Box>
                    </Box>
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
                            <Button
                                size="small"
                                variant="outlined"
                                color="primary"
                                onClick={() => setShowAllFaqs((v) => !v)}
                                sx={{ borderRadius: 3, fontSize: '0.78rem', textTransform: 'none', px: 3 }}
                            >
                                {showAllFaqs ? 'Show fewer FAQs' : `Show all ${faqs.length} FAQs`}
                            </Button>
                        </Box>
                    )}
                </Box>

                {/* ── CTA ── */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: { xs: 2, md: 4 }, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Ready to Study in Canada?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        World-class education, up to 3 years of post-study work rights, and a clear pathway to permanent residency — let us guide you through every step.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Canada Study Permit Info
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
