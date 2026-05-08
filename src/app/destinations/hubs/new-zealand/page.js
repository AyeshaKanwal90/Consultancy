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
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import LanguageIcon from '@mui/icons-material/Language';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'UG Tuition', value: 'NZD 18k–25k' },
    { label: 'PG Tuition', value: 'NZD 20k–30k' },
    { label: 'Best Apply Month', value: 'January' },
    { label: 'Mid-Year Intake', value: 'April – May' },
    { label: 'Offer Letter', value: '3–4 weeks' },
    { label: 'Spouse Work', value: 'Eligible' },
];

const universities = [
    { name: 'University of Auckland', note: 'February intake — top ranked, research-intensive', badge: 'University', feb: true },
    { name: 'University of Canterbury', note: 'February intake — engineering & science focus', badge: 'University', feb: true },
    { name: 'University of Otago', note: 'February intake — health sciences & humanities', badge: 'University', feb: true },
];

const polytechnics = [
    { name: 'Otago Polytechnic', note: 'April–May intake — practical industry education', badge: 'Mid-Year' },
    { name: 'Southern Institute of Technology (SIT)', note: 'April–May intake — affordable & hands-on', badge: 'Mid-Year' },
    { name: 'Eastern Institute of Technology (EIT)', note: 'April–May intake — strong employment outcomes', badge: 'Mid-Year' },
    { name: 'Waikato Institute of Technology (Wintec)', note: 'April–May intake — industry-oriented programmes', badge: 'Mid-Year' },
];

const courses = [
    'Business & Management',
    'Accounting & Finance',
    'Information Technology (IT)',
    'Data Analytics',
    'Engineering & Technology',
    'Construction Management',
    'Health & Nursing',
    'Hospitality & Tourism',
    'Early Childhood Education',
    'Applied Sciences',
];

const timeline = [
    { month: 'January', action: 'Best month to apply — submit application to institute' },
    { month: 'Jan (3–4 wks)', action: 'Receive Offer Letter from institute' },
    { month: 'Immediately after', action: 'Apply for Student Visa with offer letter & documents' },
    { month: 'April – May', action: 'Join Mid-Year Intake upon visa approval' },
];

const admissionItems = [
    { label: 'Undergraduate Entry', detail: 'Minimum 75% in prior qualification' },
    { label: 'Postgraduate Entry', detail: '55–65% (varies by programme)' },
    { label: 'Study Gap', detail: 'Gap is not an issue — must show valid work experience & salary slips (min. 6 months)' },
    { label: 'Bank Statement', detail: 'Minimum 3 months with full transaction history; funds must be genuine & verifiable' },
];

const whyNZ = [
    'Internationally recognised qualifications',
    'Safe & student-friendly environment',
    'Practical, job-focused learning approach',
    'Strong post-study work opportunities',
    'High visa success ratio with proper documentation',
    'April–May mid-year intake for missed February starts',
    'Spouse/partner eligible for work rights',
    'Family-friendly immigration policies',
];

const faqs = [
    {
        q: 'When is the mid-year intake in New Zealand?',
        a: 'The mid-year intake in New Zealand runs from April to May. It is mainly available at polytechnics and institutes such as Otago Polytechnic, SIT, EIT, and Wintec. Universities primarily offer a February intake with only limited mid-year options.',
    },
    {
        q: 'What are the tuition fees for studying in New Zealand?',
        a: 'Undergraduate programmes typically cost NZD 18,000–25,000 per year, while postgraduate programmes range from NZD 20,000–30,000 per year. Fees vary depending on the institute and specific programme of study.',
    },
    {
        q: 'What is the best month to apply for the April–May intake?',
        a: 'January is the ideal month to apply. You can typically expect your offer letter within 3–4 weeks, giving you enough time to apply for your student visa and complete the process before the April–May intake commences.',
    },
    {
        q: 'Is a study gap acceptable for New Zealand applications?',
        a: "Yes, a study gap is not a barrier to admission. However, you must provide valid work experience documentation, salary slips covering a minimum of 6 months, and a proper explanation letter with supporting evidence.",
    },
    {
        q: 'Can my spouse work while I study in New Zealand?',
        a: 'Yes. Spouses and partners of international students may be eligible for open work rights under New Zealand immigration policy, depending on your visa category. New Zealand has family-friendly immigration policies that support accompanying family members.',
    },
    {
        q: 'What financial documents are needed for a New Zealand student visa?',
        a: 'You need a minimum of 3 months of bank statements with a complete transaction history. The funds must be genuine, verifiable, and sufficient to cover your tuition fees and living costs. Unexplained or recently deposited lump sums may raise concerns.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInNewZealand() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in New Zealand
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        High-quality, globally recognised education in a safe and welcoming environment — with a convenient April–May mid-year intake for those who missed the February start.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['Globally Recognised Degrees', 'April–May Mid-Year Intake', 'Spouse Work Rights', 'High Visa Success Rate', 'Post-Study Work Opportunities'].map((tag) => (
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

                {/* ── MID-YEAR INTAKE HIGHLIGHT ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 2, md: 3 } }}>
                        <CalendarMonthIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            Mid-Year Intake: April – May
                        </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, maxWidth: 720, mx: 'auto', fontSize: { xs: '0.85rem', md: '0.95rem' }, lineHeight: 1.8 }}>
                        Missed the February intake? The April–May mid-year intake at New Zealand institutes is your perfect alternative. Apply in January, get your offer letter, and begin your studies by April or May.
                    </Typography>

                    {/* Application Timeline */}
                    <Typography variant="h6" fontWeight={700} sx={{ mb: 2, fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Application Timeline</Typography>
                    <Grid container spacing={{ xs: 1.5, md: 2 }} sx={{ mb: { xs: 3, md: 4 } }}>
                        {timeline.map((step, i) => (
                            <Grid item xs={12} sm={6} md={3} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent', position: 'relative' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                        <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <Typography sx={{ color: 'white', fontSize: '0.65rem', fontWeight: 800 }}>{i + 1}</Typography>
                                        </Box>
                                        <Typography variant="caption" fontWeight={700} color="primary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }}>{step.month}</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{step.action}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Popular Courses */}
                    <Typography variant="h6" fontWeight={700} sx={{ mb: 2, fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Popular Courses (Mid-Year Intake)</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {courses.map((c) => (
                            <Chip key={c} label={c} size="small" variant="outlined" color="primary" sx={{ fontSize: { xs: '0.68rem', md: '0.75rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── INSTITUTIONS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Universities & Institutes
                    </Typography>

                    {/* Universities — Feb only */}
                    <Box sx={{ mb: { xs: 3, md: 4 } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <AccountBalanceIcon color="primary" sx={{ fontSize: 20 }} />
                            <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Universities (February Intake)</Typography>
                        </Box>
                        <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2 }, mb: 2, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                            <Typography variant="caption" sx={{ fontSize: { xs: '0.72rem', md: '0.78rem' } }}>
                                ⚠️ <strong>Note:</strong> Mid-year intake is <strong>NOT</strong> commonly available at universities. These institutions primarily enrol in February.
                            </Typography>
                        </Paper>
                        <UniCarousel universities={universities} />
                    </Box>

                    {/* Polytechnics — Mid-Year */}
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <SchoolIcon color="primary" sx={{ fontSize: 20 }} />
                            <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Institutes Offering Mid-Year Intake (April–May)</Typography>
                        </Box>
                        <UniCarousel universities={polytechnics} />
                    </Box>
                </Box>

                {/* ── TUITION FEES ── */}
                <Box sx={{ mb: { xs: 5, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Tuition Fees
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { level: 'Undergraduate (UG)', range: 'NZD 18,000 – 25,000', sub: 'Per academic year', icon: <SchoolIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} /> },
                            { level: 'Postgraduate (PG)', range: 'NZD 20,000 – 30,000', sub: 'Per academic year', icon: <AccountBalanceIcon color="primary" sx={{ fontSize: { xs: 30, md: 40 } }} /> },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    {item.icon}
                                    <Typography variant="h4" fontWeight={900} color="primary" sx={{ mt: 1.5, fontSize: { xs: '1.3rem', md: '1.8rem' } }}>{item.range}</Typography>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ mt: 0.5, fontSize: { xs: '0.9rem', md: '1rem' } }}>{item.level}</Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }}>{item.sub}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 2, textAlign: 'center', fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                        * Fees vary by institute and specific programme of study.
                    </Typography>
                </Box>

                {/* ── ADMISSION & FINANCIAL REQUIREMENTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Admission & Financial Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {admissionItems.map((item, i) => (
                            <Grid item xs={12} sm={6} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                                        <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 18, md: 20 }, flexShrink: 0, mt: 0.2 }} />
                                        <Box>
                                            <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.label}</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, mt: 0.5, lineHeight: 1.6 }}>{item.detail}</Typography>
                                        </Box>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── SPOUSE & FAMILY ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Spouse & Family Policy
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { icon: <FamilyRestroomIcon color="primary" sx={{ fontSize: { xs: 30, md: 36 } }} />, title: 'Spouse Allowed', desc: 'Your spouse or partner can accompany you to New Zealand on a dependent visa.' },
                            { icon: <WorkIcon color="primary" sx={{ fontSize: { xs: 30, md: 36 } }} />, title: 'Partner Work Eligibility', desc: 'Partners may be eligible for open work rights, allowing them to work while you study.' },
                            { icon: <LanguageIcon color="primary" sx={{ fontSize: { xs: 30, md: 36 } }} />, title: 'Family-Friendly Policies', desc: "New Zealand's immigration framework is designed to support international students' families." },
                        ].map((item, i) => (
                            <Grid item xs={12} sm={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1.5 }}>
                                        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}>{item.icon}</Box>
                                    </Box>
                                    <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>{item.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, lineHeight: 1.6 }}>{item.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── WHY NEW ZEALAND ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose New Zealand?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyNZ.map((reason, i) => (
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
                        Ready to Study in New Zealand?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 640, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Don&apos;t miss the April–May intake — our advisors will guide you through admissions, documentation, and visa from start to finish.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.studyinnewzealand.govt.nz/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore Study in New Zealand
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
