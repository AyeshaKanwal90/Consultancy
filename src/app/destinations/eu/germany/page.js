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
import Divider from '@mui/material/Divider';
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
import LockIcon from '@mui/icons-material/Lock';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

// ── Data ─────────────────────────────────────────────────────────────────────

const eduTypes = [
    {
        title: 'Public Universities',
        icon: <AccountBalanceIcon color="primary" fontSize="large" />,
        points: [
            'Mostly tuition-free for all students',
            'Semester contribution only: ~€250–350',
            'Strong focus on academics & research',
            'Degrees are internationally recognized',
        ],
        highlight: true,
    },
    {
        title: 'Private Universities',
        icon: <SchoolIcon color="primary" fontSize="large" />,
        points: [
            'Tuition fees apply (varies by program)',
            'More practice-oriented programs',
            'Wider range of English-taught programs',
            'More flexible admission requirements',
        ],
        highlight: false,
    },
];

const eligibilitySections = [
    {
        label: 'Foundation Program (Studienkolleg)',
        requirements: [
            'Completion of Intermediate / FA / FSc / A-Levels',
            'Required if previous education does not meet German standards',
            'German language proficiency (usually B1–B2)',
            'Entrance examination (Aufnahmeprüfung)',
        ],
    },
    {
        label: "Bachelor's Degree",
        requirements: [
            '12 years of education + Studienkolleg, OR 13 years (A-Levels with required subjects)',
            'Relevant academic background',
            'German-taught programs: B2 / C1 German',
            'English-taught programs: IELTS (if required)',
        ],
    },
    {
        label: "Master's Degree",
        requirements: [
            "Relevant Bachelor's degree (16 years of education)",
            'Minimum CGPA as required by the university',
            'German-taught programs: B2 / C1 German',
            'English-taught programs: IELTS 6.0–6.5',
            'Some programs may require academic or professional experience',
        ],
    },
];

const universities = [
    {
        name: 'GISMA University of Applied Sciences',
        type: 'Private',
        highlights: [
            'English-taught Bachelor\'s & Master\'s degrees',
            'Focus on Business, Management, Data Science & IT',
            'Campuses in Germany (Potsdam, Berlin region)',
            'Practice-oriented, industry-linked education',
        ],
    },
    {
        name: 'University of Europe for Applied Sciences (UE)',
        type: 'Private',
        highlights: [
            'English-taught Bachelor\'s & Master\'s programs',
            'Strong focus on Business, Technology, Design & Management',
            'Campuses in Berlin, Hamburg, and Potsdam',
            'Practice-oriented with industry exposure',
        ],
    },
    {
        name: 'Berlin School of Business and Innovation (BSBI)',
        type: 'Private',
        highlights: [
            'English-taught programs',
            'Specialization in Business, Management, Finance & IT',
            'Located in Berlin',
            'Career-focused education for international students',
        ],
    },
];

const visaRequirements = [
    'University admission / enrolment letter',
    'Proof of financial resources (blocked account: €11,904/year)',
    'Valid health insurance for the full duration of study',
    'Academic documents (transcripts, certificates)',
    'Valid passport',
    'Visa fee: €75',
];

const studentWorkFacts = [
    { label: 'Working Hours', value: '20 hrs/week (during semester)' },
    { label: 'Hourly Wage', value: '~€12.41 per hour (minimum)' },
    { label: 'Monthly Earnings', value: '€800–1,000 depending on hours' },
];

const commonJobs = ['Cafes & Restaurants', 'Supermarkets & Retail', 'Delivery Services', 'On-campus student assistants'];

const faqs = [
    { q: 'Do Pakistani students need to learn German?', a: 'For German-taught programs, B2/C1 German is required. However, many private universities and some public universities offer fully English-taught programs. For Studienkolleg, German B1–B2 is typically required.' },
    { q: 'What is a blocked account?', a: 'A blocked account (Sperrkonto) is a special bank account where you deposit €11,904 for the year. You can withdraw €992 per month as a living allowance. It proves to the German embassy that you have sufficient funds to support yourself.' },
    { q: 'What is the DAAD portal?', a: 'DAAD (German Academic Exchange Service) is the official resource for international students looking to study in Germany. It lists Bachelor\'s, Master\'s & PhD programs, scholarships, and admission guidance. Visit daad.de for more.' },
    { q: 'Can I work while studying in Germany?', a: 'Yes. Students are permitted to work up to 20 hours per week during the semester. The minimum wage is approximately €12.41/hour, meaning students typically earn €800–1,000/month.' },
    { q: 'What happens after graduation?', a: 'After graduating from a German university, you can apply for an 18-month Post-Study Work Residence Permit, allowing you to look for a job in your field without needing a separate work visa.' },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInGermany() {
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
                        Study in Germany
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
                        One of the most popular study destinations for international students — combining high-quality education, affordable tuition, and globally recognized degrees with exceptional career opportunities.
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['Tuition-Free Public Universities', '€250–350 Semester Fee', '18-Month Post-Study Work Permit', 'Top Global Rankings'].map((tag) => (
                            <Chip key={tag} label={tag} color="primary" variant="outlined" size="small" sx={{ fontSize: { xs: '0.7rem', md: '0.8rem' } }} />
                        ))}
                    </Box>
                </Box>

                {/* ── EDUCATION SYSTEM ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Education System in Germany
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
                        Cost of Study & Living
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {[
                            { label: 'Public University Tuition', value: '€0 (Free)', sub: 'Semester contribution only: €250–350' },
                            { label: 'Private University Tuition', value: 'Varies', sub: 'Depends on program' },
                            { label: 'Monthly Living Costs', value: '~€934/mo', sub: 'Accommodation, food, transport' },
                            { label: 'Blocked Account', value: '€11,904/yr', sub: '≈ €992/month for living expenses' },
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

                {/* ── VISA ── */}
                <Grid container spacing={{ xs: 2, md: 6 }} sx={{ mb: { xs: 3, md: 10 } }}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.6rem' }, mb: { xs: 1.5, md: 3 } }}>
                            Student Visa Requirements
                        </Typography>
                        <List dense>
                            {visaRequirements.map((r, i) => (
                                <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 30 }}><CheckCircleIcon color="primary" sx={{ fontSize: 18 }} /></ListItemIcon>
                                    <ListItemText primary={r} primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }} />
                                </ListItem>
                            ))}
                        </List>
                        <Paper elevation={0} sx={{ mt: 2, p: 2, bgcolor: 'rgba(20,184,166,0.08)', borderRadius: 2, borderLeft: '4px solid', borderColor: 'primary.main' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                <LockIcon color="primary" sx={{ fontSize: 18 }} />
                                <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>Blocked Account (Sperrkonto)</Typography>
                            </Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }}>
                                You must deposit €11,904 in a blocked account before applying for your visa. You can withdraw €992/month once in Germany.
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* DAAD */}
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '1.1rem', md: '1.6rem' }, mb: { xs: 1.5, md: 3 } }}>
                            DAAD — Official Study Portal
                        </Typography>
                        <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, border: '1px solid', borderColor: 'divider', borderRadius: 3, mb: 2 }}>
                            <Typography variant="body2" sx={{ lineHeight: 1.9, fontSize: { xs: '0.85rem', md: '0.95rem' }, mb: 2 }}>
                                <strong>DAAD</strong> (German Academic Exchange Service) is the official platform for international students seeking to study in Germany. It is an information and scholarship portal — not a university itself.
                            </Typography>
                            {['Find Bachelor\'s, Master\'s & PhD programs', 'Details on German universities & admission', 'Scholarship and funding opportunities', 'Guidance on living costs & student life'].map((p, i) => (
                                <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mb: 0.75 }}>
                                    <CheckCircleIcon color="primary" sx={{ fontSize: 17, mt: 0.2, flexShrink: 0 }} />
                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }}>{p}</Typography>
                                </Box>
                            ))}
                            <Button
                                href="https://www.daad.de/en/"
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="outlined"
                                size="small"
                                color="primary"
                                sx={{ mt: 2, textTransform: 'none', borderRadius: 2, fontSize: { xs: '0.8rem', md: '0.875rem' } }}
                            >
                                Visit daad.de →
                            </Button>
                        </Paper>
                    </Grid>
                </Grid>

                {/* ── SCHOLARSHIPS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2.5, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Scholarships for International Students
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: { xs: 2, md: 4 }, maxWidth: 700, mx: 'auto', fontSize: { xs: '0.82rem', md: '0.95rem' } }}>
                        Germany offers a range of scholarship opportunities — including fully funded options — for international students from Pakistan.
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={240}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={[
                            { name: 'DAAD Scholarships*', type: 'Fully Funded', color: 'success', desc: 'Germany\'s largest scholarship provider. Covers tuition, living expenses, travel allowance, and health insurance for Bachelor\'s, Master\'s, and PhD students.', link: 'https://www.daad.de/en/' },
                            { name: 'Deutschlandstipendium*', type: 'Partial', color: 'primary', desc: 'A national scholarship programme co-funded by private sponsors and the German government. Awards €300/month to high-achieving students at German universities.', link: null },
                            { name: 'Heinrich Böll Foundation Scholarship*', type: 'Fully Funded', color: 'success', desc: 'Covers living expenses and study costs for undergraduate and postgraduate students. Strong focus on social commitment and academic excellence.', link: null },
                            { name: 'Konrad-Adenauer-Stiftung Scholarship*', type: 'Fully Funded', color: 'success', desc: 'Awards stipends to highly motivated international students with outstanding academic achievement and civic engagement.', link: null },
                            { name: 'University-Specific Scholarships*', type: 'Varies', color: 'warning', desc: 'Many German universities offer their own merit-based scholarships — including partial and full tuition waivers — for international applicants.', link: null },
                        ].map((s, i) => (
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 0.5 }}>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.82rem', md: '0.95rem' }, lineHeight: 1.3 }}>{s.name}</Typography>
                                    <Chip label={s.type} size="small" color={s.color} sx={{ fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 18, md: 22 } }} />
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.85rem' }, lineHeight: 1.7, flexGrow: 1 }}>{s.desc}</Typography>
                                {s.link && (
                                    <Button href={s.link} target="_blank" rel="noopener noreferrer" size="small" variant="outlined" color="primary"
                                        sx={{ mt: 'auto', textTransform: 'none', borderRadius: 2, fontSize: { xs: '0.72rem', md: '0.8rem' }, alignSelf: 'flex-start' }}>
                                        Learn More →
                                    </Button>
                                )}
                            </Paper>
                        ))}
                    />
                    {/* Footnote */}
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: { xs: 2, md: 3 }, textAlign: 'center', fontSize: { xs: '0.68rem', md: '0.75rem' }, fontStyle: 'italic' }}>
                        * Awarded at the discretion of the institute. Terms and conditions apply.
                    </Typography>
                </Box>

                {/* ── FEATURED UNIVERSITIES ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 2.5, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Featured Universities in Germany
                    </Typography>
                    <Grid container spacing={{ xs: 1.5, md: 3 }}>
                        {universities.map((u, i) => (
                            <Grid item xs={6} md={4} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.72rem', sm: '0.85rem', md: '1rem' }, lineHeight: 1.3, mb: { xs: 0.75, md: 1.5 } }}>{u.name}</Typography>
                                    <Chip label={u.type} size="small" color={u.type === 'Public' ? 'success' : 'warning'} sx={{ mb: { xs: 1, md: 2 }, fontSize: { xs: '0.6rem', md: '0.7rem' }, height: { xs: 18, md: 24 } }} />
                                    <List dense>
                                        {u.highlights.map((h, j) => (
                                            <ListItem key={j} sx={{ px: 0, py: { xs: 0.2, md: 0.3 } }}>
                                                <ListItemIcon sx={{ minWidth: { xs: 20, md: 26 } }}><CheckCircleIcon color="primary" sx={{ fontSize: { xs: 13, md: 16 } }} /></ListItemIcon>
                                                <ListItemText primary={h} primaryTypographyProps={{ fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.85rem' }, color: 'text.secondary' }} />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── WORK & POST-STUDY ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 3, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}>
                        Work While Studying &amp; Post-Study Opportunities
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
                                Post-Study Work Permit
                            </Typography>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, border: '2px solid', borderColor: 'primary.main', position: 'relative', overflow: 'hidden' }}>
                                <Box sx={{ position: 'absolute', top: -10, right: -10, width: 80, height: 80, borderRadius: '50%', bgcolor: 'rgba(20,184,166,0.1)' }} />
                                <FlightTakeoffIcon color="primary" sx={{ fontSize: { xs: 28, md: 36 }, mb: 1 }} />
                                <Typography variant="h4" fontWeight={800} color="primary" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 0.5 }}>18 Months</Typography>
                                <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Post-Study Work Residence Permit</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: { xs: '0.82rem', md: '0.875rem' } }}>
                                    After graduation from a German university, you can apply for an 18-month residence permit to search for a job in your field — without needing a separate work visa. Once employed, you can transition to a permanent work and residence permit.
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
                        Ready to Study in Germany?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Book a free consultation with our Germany specialists — from Studienkolleg to visa approval, we handle it all.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button href="https://www.daad.de/en/" target="_blank" rel="noopener noreferrer" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Explore DAAD
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
