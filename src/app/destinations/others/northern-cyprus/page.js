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
import VerifiedIcon from '@mui/icons-material/Verified';
import TimerIcon from '@mui/icons-material/Timer';
import WorkIcon from '@mui/icons-material/Work';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const countryFacts = [
    { label: 'Capital', value: 'Nicosia' },
    { label: 'Currency', value: 'Euro (€)' },
    { label: 'Language', value: 'English' },
    { label: 'Visa Success', value: 'Up to 99%' },
    { label: 'Climate', value: 'Mediterranean' },
    { label: 'Location', value: 'Mediterranean' },
];

const universities = [
    {
        name: 'UCLan Cyprus',
        highlight: true,
        badge: 'Dual Degree',
        desc: 'Offers dual degree programs — students receive both a UK degree and a Cyprus degree. Programs are internationally recognised.',
        programs: ['Business Management', 'Arts & Media', 'Science', 'Psychology', 'Law', 'Computer Science'],
        fees: [
            { level: 'Foundation', fee: '€5,500' },
            { level: "Bachelor's (1st year)", fee: '€6,500' },
            { level: "Master's (Business Mgmt)", fee: '€7,500 (1.5 yrs)' },
            { level: "Master's (Computer Science)", fee: '€8,900' },
        ],
    },
    {
        name: 'Neapolis University',
        highlight: false,
        badge: 'Affordable',
        desc: 'Known for business, management, and social sciences. Offers affordable tuition fees and strong academic support.',
        programs: ['Business Management', 'Social Sciences', 'Psychology', 'Law', 'Management'],
        fees: [
            { level: 'Foundation', fee: '€5,000' },
            { level: "Bachelor's", fee: '€6,000' },
            { level: "Master's", fee: '€7,000 (upfront)' },
        ],
    },
];

const admissionReqs = [
    {
        level: "Foundation & Bachelor's",
        icon: <SchoolIcon color="primary" />,
        reqs: ['Matric + Intermediate', 'Minimum 50% marks', 'No IELTS required (English-medium institutions)'],
    },
    {
        level: "Master's Degree",
        icon: <AccountBalanceIcon color="primary" />,
        reqs: [
            "Bachelor's degree with minimum 50% marks",
            "ADP (Associate Degree Program) holders — direct Master's admission",
            "B.Com (2 years) holders — direct Master's admission",
        ],
    },
];

const financialReqs = [
    'Bank statement showing €7,000',
    'For fresh accounts: approximately PKR 25 lakh',
    'Account Maintenance Certificate required',
    'Initial deposit required before visa processing begins',
];

const legalMedical = [
    { label: 'Medical Test Report', icon: <MedicalServicesIcon color="primary" sx={{ fontSize: 18 }} /> },
    { label: 'Police Character Certificate', icon: <VerifiedIcon color="primary" sx={{ fontSize: 18 }} /> },
];

const whyChoose = [
    'Up to 99% visa success ratio',
    'No embassy or university interview',
    'Universities handle the visa process themselves',
    'Dual UK + Cyprus degree (UCLan)',
    'Moderate Mediterranean climate & safe environment',
    'Affordable tuition compared to many European countries',
];

const faqs = [
    {
        q: 'Do students need to visit the embassy for a Northern Cyprus visa?',
        a: 'No. The university applies for and obtains the visa on behalf of the student. There is no embassy visit, no embassy interview, and no university interview required.',
    },
    {
        q: 'What is the visa success rate for Northern Cyprus?',
        a: 'Northern Cyprus has one of the highest visa success rates — up to 99%. The university-managed process and clear documentation requirements contribute to this high success rate.',
    },
    {
        q: "Can ADP or B.Com (2-year) holders apply for a Master's degree?",
        a: "Yes. Both ADP (Associate Degree Program) holders and B.Com (2-year) holders can get direct admission into Master's programs.",
    },
    {
        q: 'What financial documents are required?',
        a: 'A bank statement showing €7,000 is required (approximately PKR 25 lakh for fresh accounts), along with an Account Maintenance Certificate. An initial deposit is also required before visa processing begins.',
    },
    {
        q: 'How long does visa processing take?',
        a: 'The offer letter and initial processing take 2–3 weeks. Visa processing itself takes 60–90 working days.',
    },
    {
        q: "What is UCLan Cyprus's dual degree program?",
        a: 'UCLan Cyprus offers dual degree programs through which students receive two internationally recognised degrees — one from a UK institution and one from Cyprus — greatly enhancing their global career prospects.',
    },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInNorthernCyprus() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study in Northern Cyprus
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        A Mediterranean destination with up to 99% visa success, university-managed visa process, and the unique advantage of earning a dual UK + Cyprus degree.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['Up to 99% Visa Success', 'No Embassy Interview', 'Dual UK + Cyprus Degree', 'University Manages Visa'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small"
                                sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── COUNTRY OVERVIEW ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        About Northern Cyprus
                    </Typography>
                    <Typography variant="body2" color="text.secondary"
                        sx={{ textAlign: 'center', mb: { xs: 2.5, md: 4 }, maxWidth: 680, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                        Northern Cyprus is a Mediterranean island destination located at the crossroads of Europe, Asia, and the Middle East — south of Turkey and north of Cyprus. It is a popular student-friendly destination with an English-taught environment and a very high visa success rate.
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

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 5, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Visa Process
                    </Typography>

                    <Paper elevation={0} sx={{ mb: { xs: 2, md: 3 }, p: { xs: 2.5, md: 4 }, borderRadius: { xs: 2, md: 3 }, border: '2px solid', borderColor: 'primary.main', textAlign: 'center', bgcolor: 'rgba(20,184,166,0.05)' }}>
                        <Typography variant="h1" fontWeight={900} color="primary" sx={{ fontSize: { xs: '3rem', md: '5rem' }, lineHeight: 1 }}>99%</Typography>
                        <Typography variant="h5" fontWeight={700} sx={{ mt: 1, mb: 1, fontSize: { xs: '1rem', md: '1.4rem' } }}>Visa Success Rate</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 520, mx: 'auto', fontSize: { xs: '0.82rem', md: '0.9rem' } }}>
                            One of the highest in the region. The university applies for and obtains the student visa — no embassy visit, no interview.
                        </Typography>
                    </Paper>

                    <Grid container spacing={{ xs: 1.5, md: 2 }}>
                        {[
                            { icon: <SchoolIcon color="primary" />, title: 'University Applies', desc: 'The university handles the entire visa application on behalf of the student.' },
                            { icon: <VerifiedIcon color="primary" />, title: 'No Embassy Visit', desc: 'Students do not need to travel to or visit any embassy.' },
                            { icon: <VerifiedIcon color="primary" />, title: 'No Interview', desc: 'No embassy interview and no university interview required.' },
                            { icon: <TimerIcon color="primary" />, title: 'Processing Time', desc: '2–3 weeks for offer letter. 60–90 working days for visa.' },
                        ].map((item, i) => (
                            <Grid item xs={6} sm={6} md={3} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', width: 'fit-content' }}>{item.icon}</Box>
                                    <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', md: '0.9rem' } }}>{item.title}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' }, lineHeight: 1.7 }}>{item.desc}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Note:</strong> Visa fees are included in the university charges — no separate payment required.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Universities in Northern Cyprus
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={260}
                        desktopGrid={{ xs: 12, sm: 12, md: 6, spacing: 2 }}
                        items={universities.map((uni, i) => (
                            <Paper elevation={uni.highlight ? 4 : 0} className="card-lift"
                                sx={{ p: { xs: 2, md: 3.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: uni.highlight ? 'primary.main' : 'divider', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                                    <Typography variant="h5" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.3rem' } }}>{uni.name}</Typography>
                                    <Chip label={uni.badge} size="small" color="primary" sx={{ fontSize: { xs: '0.65rem', md: '0.72rem' }, height: { xs: 22, md: 26 } }} />
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.875rem' }, lineHeight: 1.7 }}>{uni.desc}</Typography>
                                <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
                                <Box>
                                    <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1 }}>Programs</Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                                        {uni.programs.map((p) => (
                                            <Chip key={p} label={p} size="small" variant="outlined" sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 20, md: 24 }, borderColor: 'rgba(255,255,255,0.15)' }} />
                                        ))}
                                    </Box>
                                </Box>
                                <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
                                <Box>
                                    <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem', display: 'block', mb: 1.5 }}>Tuition Fees</Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                        {uni.fees.map((f, j) => (
                                            <Box key={j} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.72rem', md: '0.85rem' } }}>{f.level}</Typography>
                                                <Typography variant="subtitle2" fontWeight={700} color="primary" sx={{ fontSize: { xs: '0.78rem', md: '0.9rem' } }}>{f.fee}</Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                            </Paper>
                        ))}
                    />
                </Box>

                {/* ── ADMISSION REQUIREMENTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Admission Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {admissionReqs.map((req, i) => (
                            <Grid item xs={6} sm={6} key={i}>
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

                {/* ── FINANCIAL + MEDICAL ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Financial & Document Requirements
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        <Grid item xs={12} md={7}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Financial Requirements</Typography>
                                <List dense disablePadding>
                                    {financialReqs.map((req, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 16 }} /></ListItemIcon>
                                            <ListItemText primary={req} primaryTypographyProps={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                                <Paper elevation={0} sx={{ mt: 2, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>Bank Statement Requirement</Typography>
                                        <Typography variant="h6" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.2rem' } }}>€7,000</Typography>
                                    </Box>
                                </Paper>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} md={5}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', flexGrow: 1 }}>
                                    <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Medical & Legal Documents</Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                        {legalMedical.map((doc, i) => (
                                            <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                {doc.icon}
                                                <Typography variant="body2" sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>
                                                    {doc.label} <Chip label="Mandatory" size="small" color="error" sx={{ fontSize: '0.6rem', height: 18, ml: 0.5 }} />
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Paper>
                                <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'primary.main', bgcolor: 'rgba(20,184,166,0.04)' }}>
                                    <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Salary After Study</Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <WorkIcon color="primary" />
                                        <Box>
                                            <Typography variant="h5" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1.2rem', md: '1.5rem' }, lineHeight: 1.1 }}>€1,800 – €2,200</Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', md: '0.75rem' } }}>Average monthly salary after studies</Typography>
                                        </Box>
                                    </Box>
                                </Paper>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WHY CHOOSE ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Northern Cyprus?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={whyChoose.map((reason, i) => (
                            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 16, md: 22 }, flexShrink: 0, mt: 0.1 }} />
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.9rem' }, lineHeight: 1.6 }}>{reason}</Typography>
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
                        Ready to Study in Northern Cyprus?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        With up to 99% visa success and no embassy visit — let us guide you through the entire process effortlessly.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.uclancyprus.ac.cy/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore UCLan Cyprus
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
