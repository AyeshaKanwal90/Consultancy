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
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const eduTypes = [
    {
        title: 'Public Universities',
        icon: <AccountBalanceIcon color="primary" fontSize="large" />,
        points: [
            'Mostly government-funded institutions',
            'Focus on theoretical knowledge and research',
            'Globally recognized degrees',
            'Low tuition fees compared to many other countries',
        ],
        highlight: false,
    },
    {
        title: 'Universities of Applied Sciences (UAS)',
        icon: <SchoolIcon color="primary" fontSize="large" />,
        points: [
            'Practice-oriented and industry focused',
            'Strong links with employers',
            'Many English-taught Bachelor\'s and Master\'s programs',
            'Popular among international students',
        ],
        highlight: true,
    },
];

const eligibilitySections = [
    {
        label: "Bachelor's Degree",
        requirements: [
            'Completion of 12 years of education',
            'Relevant academic background',
            'English language proficiency (IELTS or equivalent, if required)',
        ],
    },
    {
        label: "Master's Degree",
        requirements: [
            "Relevant Bachelor's degree",
            'Minimum CGPA as per university requirements',
            'English language proficiency: IELTS 6.0–6.5 or equivalent',
        ],
    },
];

const visaDocuments = [
    'Admission letter from a Finnish institution',
    'Proof of sufficient funds for the duration of study',
    'Valid health insurance',
    'Valid passport',
    'Completed residence permit application',
];

const studentWorkFacts = [
    { label: 'Working Hours', value: 'Up to 30 hrs/week' },
    { label: 'Average Hourly Wage', value: '€9–13 per hour' },
    { label: 'Monthly Earnings', value: '€1,000–1,500 (approximate)' },
];

const commonJobs = ['Cafes & Restaurants', 'Supermarkets & Retail', 'On-campus Student Roles', 'IT & Tech Support', 'Tutoring'];

const faqs = [
    {
        q: 'What language do I need to study in Finland?',
        a: 'Many Finnish universities — especially Universities of Applied Sciences — offer fully English-taught Bachelor\'s and Master\'s programs. Finnish or Swedish is only required for Finnish-taught programs.',
    },
    {
        q: 'How much are tuition fees in Finland?',
        a: 'Tuition fees range from €6,000 to €15,000 per year depending on the program and institution. Some universities also offer scholarships or tuition waivers for high-achieving international students.',
    },
    {
        q: 'How much money do I need to show for a Finnish residence permit?',
        a: 'You must demonstrate proof of funds — approximately €560–700 per month is the typical living cost requirement. Students must show sufficient financial resources as part of their residence permit application.',
    },
    {
        q: 'Can I work while studying in Finland?',
        a: 'Yes. International students in Finland can work up to 30 hours per week during the semester, which is one of the most generous allowances in Europe. The average student wage is €9–13 per hour.',
    },
    {
        q: 'How do I apply for a Finnish residence permit from Qatar?',
        a: 'Students applying through Qatar must book an appointment at the Embassy of Finland in Qatar. The appointment is mandatory for biometric submission and document verification before the residence permit application is submitted.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInFinland() {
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
                        Study in Finland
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
                        A leading destination for high-quality education, English-taught programs, and a student-friendly environment — where innovation, research, and practical learning come together.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['English-Taught Programs', 'Up to 30 hrs/week Work Rights', 'Innovation-Driven Education', 'Student-Friendly Environment'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small" sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── EDUCATION SYSTEM ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education System in Finland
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
                            { label: 'Annual Tuition Fees', value: '€6,000–15,000', sub: 'Varies by program and institution' },
                            { label: 'Monthly Living Costs', value: '€560–700', sub: 'Accommodation, food, transport & personal expenses' },
                            { label: 'Working Hours Allowed', value: '30 hrs/week', sub: 'During semester — one of the highest in Europe' },
                            { label: 'Average Student Wage', value: '€9–13/hr', sub: 'Part-time earnings to support living costs' },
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

                {/* ── RESIDENCE PERMIT & VISA ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Student Residence Permit Process
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 6 }}>
                        <Grid item xs={12} md={6}>
                            <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.6rem' }, mb: { xs: 1.5, md: 3 } }}>
                                Required Documents
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                                International students must apply for a Finnish residence permit after receiving their admission letter. The following documents are required:
                            </Typography>
                            <List dense>
                                {visaDocuments.map((doc, i) => (
                                    <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 30 }}><CheckCircleIcon color="primary" sx={{ fontSize: 18 }} /></ListItemIcon>
                                        <ListItemText primary={doc} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                    </ListItem>
                                ))}
                            </List>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.6rem' }, mb: { xs: 1.5, md: 3 } }}>
                                Applying Through Qatar
                            </Typography>
                            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
                                <Typography variant="body2" sx={{ lineHeight: 1.9, fontSize: { xs: '0.85rem', md: '0.95rem' }, mb: 2 }}>
                                    For applicants applying through Qatar, visa and residence permit appointments are handled via the <strong>Embassy of Finland</strong>.
                                </Typography>
                                {[
                                    'Book an appointment at the Embassy of Finland in Qatar',
                                    'Appointment is mandatory for biometric submission',
                                    'Bring all required documents for verification',
                                    'Residence permit application submitted after appointment',
                                ].map((p, i) => (
                                    <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mb: 0.75 }}>
                                        <CheckCircleIcon color="primary" sx={{ fontSize: 17, mt: 0.2, flexShrink: 0 }} />
                                        <Typography variant="body2" sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{p}</Typography>
                                    </Box>
                                ))}
                                <Paper elevation={0} sx={{ mt: 2.5, p: { xs: 1.5, md: 2 }, bgcolor: 'rgba(20,184,166,0.08)', borderRadius: 2, borderLeft: '4px solid', borderColor: 'primary.main' }}>
                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' }, color: 'text.secondary', lineHeight: 1.7 }}>
                                        <strong>Note:</strong> Embassy appointments are mandatory before submitting the residence permit application. Book early to avoid delays.
                                    </Typography>
                                </Paper>
                            </Paper>
                        </Grid>
                    </Grid>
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
                                <Typography variant="h4" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 0.5 }}>30 hrs/week</Typography>
                                <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Maximum Part-Time Work Allowance</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: { xs: '0.82rem', md: '0.875rem' } }}>
                                    Finland allows one of the most generous student work rights in Europe — up to 30 hours per week during studies. Part-time work helps cover living expenses, though it is not sufficient to cover full tuition fees on its own.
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
                        Ready to Study in Finland?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Book a free consultation with our Finland specialists — from university selection to residence permit approval, we handle it all.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.studyinfinland.fi/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore Study in Finland
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
