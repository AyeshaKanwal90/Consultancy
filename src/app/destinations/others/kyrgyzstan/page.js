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
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DescriptionIcon from '@mui/icons-material/Description';
import Link from 'next/link';
import MobileSlider from '@/components/MobileSlider';

// ── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
    { label: 'MBBS Duration', value: '5 Years' },
    { label: 'Medium', value: 'English' },
    { label: 'Min. Eligibility', value: 'FSc 60%' },
    { label: 'Visa Ratio', value: '100%*' },
    { label: 'Bank Statement', value: 'Not Required' },
    { label: 'Intake', value: 'September 2025' },
];

const ksmaDocs = [
    { item: 'Tuition Fee (Per Semester)', fee: '$2,300' },
    { item: 'Registration Fee (One Time)', fee: '$400' },
    { item: 'Invitation + Airport Receiving + Document Translation', fee: '$1,300' },
    { item: 'E-Visa Fee', fee: '$200' },
    { item: 'Visa Extension + Medical (Per Year)', fee: '$250' },
    { item: 'Hostel + Mess (Per Semester)', fee: '$1,000' },
    { item: 'Hostel Security (One Time)', fee: '$50' },
];

const ksmaFirstSemTotal = '$5,500';

const ksmaPackageNotes = [
    '2nd to 10th semester tuition fee: $2,300 per semester',
    'Hostel & mess compulsory for first year',
    'Separate hostels for boys & girls',
    '3-time Pakistani food available',
    'NRE, PLAB & USMLE coaching included',
    'Medical insurance approx. $185 (if implemented by government)',
];

const iukFees = [
    { item: 'Tuition Fee (Per Semester)', fee: '$2,300' },
    { item: 'Registration Fee (One Time)', fee: '$400' },
    { item: 'Admission + Airport Receiving + Documentation + Eligibility', fee: '$1,300' },
    { item: 'E-Visa + Invitation Fee', fee: '$200' },
    { item: 'Visa Extension + Medical Insurance (Per Year)', fee: '$350' },
    { item: 'Hostel + Mess (Per Semester)', fee: '$1,100' },
    { item: 'Hostel Security (One Time)', fee: '$50' },
];

const iukFirstSemTotal = '$5,700';

const iukNotes = [
    '2nd to 10th semester tuition fee: $2,300 per semester',
    'Hostel compulsory for first year',
    'Separate hostels for boys & girls',
    '3-time Halal Pakistani food',
    'NRE, PLAB & USMLE coaching included',
    'Pakistani faculty support available',
];

const eligibility = [
    'FSc Pre-Medical with minimum 60%, OR A-Level / Equivalent qualification',
    'MDCAT (as per PMDC requirements)',
    'Valid passport',
];

const requiredDocs = [
    'Matric Mark Sheet',
    'FSc Mark Sheet',
    'MDCAT Result Card',
    'Valid Passport',
    '1 White Background Photograph',
];

const whyKyrgyzstan = [
    'Affordable fee structure compared to private medical colleges',
    'English medium education throughout',
    'WHO & internationally recognized universities',
    '100% visa ratio (subject to documentation)',
    'No bank statement required (as per package structure)',
    'Study gap acceptable',
    'Free coaching for NRE, USMLE & PLAB',
    'Separate hostels with 3-time Halal Pakistani food',
];

const visaSteps = [
    { step: 'Official Admission Letter', desc: 'Issued by the university after confirmation of enrolment.' },
    { step: 'Invitation Letter', desc: 'Required for the E-Visa application process.' },
    { step: 'E-Visa Processing', desc: 'Applied online; E-Visa fee included in the package.' },
    { step: 'Airport Pickup Assistance', desc: 'University arranges pickup upon student arrival.' },
    { step: 'Annual Visa Extension', desc: 'Visa extension and medical processing handled by university administration each year.' },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function StudyInKyrgyzstan() {
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="lg">

                {/* ── HERO ── */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
                    <Typography variant="h2" component="h1"
                        sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.2rem' }, color: 'primary.main' }}>
                        Study MBBS in Kyrgyzstan
                    </Typography>
                    <Typography variant="h6" color="text.secondary"
                        sx={{ maxWidth: 780, mx: 'auto', lineHeight: 1.8, fontSize: { xs: '0.95rem', md: '1.15rem' } }}>
                        One of the most affordable and popular destinations for Pakistani students pursuing MBBS abroad —
                        internationally recognized universities, English-medium programmes, affordable tuition, and high visa success rates.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mt: 3 }}>
                        {['5-Year MBBS', 'English Medium', 'WHO Recognized', '100% Visa Ratio*', 'No Bank Statement', 'NRE/USMLE/PLAB Coaching'].map((tag) => (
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

                {/* ── MBBS PROGRAMME DETAILS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 2, md: 3 } }}>
                        <LocalHospitalIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            MBBS Programme Details
                        </Typography>
                    </Box>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {[
                            { label: 'Duration', value: '5 Years (10 Semesters)' },
                            { label: 'Medium of Instruction', value: 'English' },
                            { label: 'Teaching Hospitals', value: 'Affiliated Government Hospitals' },
                            { label: 'Recognition', value: 'WHO & Internationally Recognized' },
                        ].map((item, i) => (
                            <Grid item xs={6} sm={6} md={3} key={i}>
                                <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent', textAlign: 'center' }}>
                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5, fontSize: { xs: '0.68rem', md: '0.73rem' } }}>{item.label}</Typography>
                                    <Typography variant="subtitle1" fontWeight={700} color="primary" sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>{item.value}</Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ── UNIVERSITY 1: KSMA ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: { xs: 2, md: 3 } }}>
                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', flexShrink: 0 }}>
                            <SchoolIcon color="primary" />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight={700} sx={{ fontSize: { xs: '1.1rem', sm: '1.4rem', md: '1.8rem' } }}>
                                Kyrgyz State Medical Academy (KSMA-KGMA)
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                One of the oldest and most reputed government medical universities in Kyrgyzstan.
                            </Typography>
                        </Box>
                    </Box>

                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Fee table */}
                        <Grid item xs={12} md={7}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
                                    Fee Structure — September 2025 Intake
                                </Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.72rem', md: '0.8rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Item</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.72rem', md: '0.8rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Amount (USD)</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {ksmaDocs.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)', color: 'text.secondary' }}>{row.item}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.75rem', md: '0.82rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.fee}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Divider sx={{ my: 1.5, borderColor: 'primary.main', opacity: 0.3 }} />
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="body2" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>Total Package — 1st Semester</Typography>
                                    <Typography variant="h6" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{ksmaFirstSemTotal}</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        {/* Notes */}
                        <Grid item xs={12} md={5}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Important Notes</Typography>
                                <List dense disablePadding>
                                    {ksmaPackageNotes.map((note, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 26 }}><CheckCircleIcon color="primary" sx={{ fontSize: 14 }} /></ListItemIcon>
                                            <ListItemText primary={note} primaryTypographyProps={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── UNIVERSITY 2: IUK ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: { xs: 2, md: 3 } }}>
                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)', flexShrink: 0 }}>
                            <SchoolIcon color="primary" />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight={700} sx={{ fontSize: { xs: '1.1rem', sm: '1.4rem', md: '1.8rem' } }}>
                                International University of Kyrgyzstan (IUK-ISM)
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                A well-recognized private medical university offering a 5-year English-medium MBBS programme for international students.
                            </Typography>
                        </Box>
                    </Box>

                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Fee table */}
                        <Grid item xs={12} md={7}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
                                    Fee Structure — September 2025 Intake
                                </Typography>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.72rem', md: '0.8rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Item</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700, fontSize: { xs: '0.72rem', md: '0.8rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.08)', color: 'text.secondary' }}>Amount (USD)</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {iukFees.map((row, i) => (
                                            <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                                                <TableCell sx={{ fontSize: { xs: '0.75rem', md: '0.82rem' }, pl: 0, borderColor: 'rgba(255,255,255,0.06)', color: 'text.secondary' }}>{row.item}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '0.75rem', md: '0.82rem' }, pr: 0, borderColor: 'rgba(255,255,255,0.06)' }}>{row.fee}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Divider sx={{ my: 1.5, borderColor: 'primary.main', opacity: 0.3 }} />
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="body2" fontWeight={700} sx={{ fontSize: { xs: '0.85rem', md: '0.95rem' } }}>Total Package — 1st Semester</Typography>
                                    <Typography variant="h6" fontWeight={900} color="primary" sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{iukFirstSemTotal}</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        {/* Notes */}
                        <Grid item xs={12} md={5}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>Important Notes</Typography>
                                <List dense disablePadding>
                                    {iukNotes.map((note, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 26 }}><CheckCircleIcon color="primary" sx={{ fontSize: 14 }} /></ListItemIcon>
                                            <ListItemText primary={note} primaryTypographyProps={{ fontSize: { xs: '0.78rem', md: '0.85rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── ELIGIBILITY & DOCUMENTS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 5 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Eligibility &amp; Required Documents
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 3 }}>
                        {/* Eligibility */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}><SchoolIcon color="primary" /></Box>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Eligibility Criteria</Typography>
                                </Box>
                                <List dense disablePadding>
                                    {eligibility.map((req, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 15 }} /></ListItemIcon>
                                            <ListItemText primary={req} primaryTypographyProps={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>

                        {/* Required Documents */}
                        <Grid item xs={12} md={6}>
                            <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.1)' }}><DescriptionIcon color="primary" /></Box>
                                    <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Required Documents</Typography>
                                </Box>
                                <List dense disablePadding>
                                    {requiredDocs.map((doc, i) => (
                                        <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 28 }}><CheckCircleIcon color="primary" sx={{ fontSize: 15 }} /></ListItemIcon>
                                            <ListItemText primary={doc} primaryTypographyProps={{ fontSize: { xs: '0.82rem', md: '0.875rem' } }} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* ── WHY KYRGYZSTAN ── */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', borderRadius: { xs: 2, md: 4 }, p: { xs: 2, md: 5 } }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                        Why Choose Kyrgyzstan for MBBS?
                    </Typography>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 3, spacing: 2 }}
                        items={whyKyrgyzstan.map((reason, i) => (
                            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', p: { xs: 1.5, md: 2 }, borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                                <CheckCircleIcon color="primary" sx={{ fontSize: { xs: 16, md: 20 }, flexShrink: 0, mt: 0.1 }} />
                                <Typography variant="body2" sx={{ fontSize: { xs: '0.78rem', md: '0.875rem' }, lineHeight: 1.6 }}>{reason}</Typography>
                            </Box>
                        ))}
                    />
                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 2, fontSize: { xs: '0.65rem', md: '0.7rem' } }}>
                        * 100% visa ratio is subject to complete and correct documentation as per university requirements.
                    </Typography>
                </Box>

                {/* ── VISA PROCESS ── */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: { xs: 3, md: 5 } }}>
                        <FlightTakeoffIcon color="primary" sx={{ fontSize: { xs: 24, md: 32 } }} />
                        <Typography variant="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.2rem' } }}>
                            Visa Process
                        </Typography>
                    </Box>
                    <MobileSlider
                        mobileCardWidth={220}
                        desktopGrid={{ xs: 12, sm: 6, md: 4, spacing: 2 }}
                        items={visaSteps.map((step, i) => (
                            <Paper elevation={0} sx={{ p: { xs: 1.5, md: 2.5 }, height: '100%', borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: i === 0 ? 'primary.main' : 'divider', bgcolor: i === 0 ? 'rgba(20,184,166,0.04)' : 'transparent' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <Box sx={{ width: 24, height: 24, borderRadius: '50%', bgcolor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Typography sx={{ color: 'white', fontSize: '0.7rem', fontWeight: 800 }}>{i + 1}</Typography>
                                    </Box>
                                    <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.8rem', md: '0.92rem' } }}>{step.step}</Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.72rem', md: '0.85rem' }, lineHeight: 1.6, pl: '32px' }}>{step.desc}</Typography>
                            </Paper>
                        ))}
                    />
                    <Paper elevation={0} sx={{ mt: { xs: 2, md: 3 }, p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: 'rgba(20,184,166,0.07)', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                        <Typography variant="body2" sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            <strong>Hassle-Free Process:</strong> Visa extension and medical processing is handled annually by the university administration — students do not need to manage this independently.
                        </Typography>
                    </Paper>
                </Box>

                {/* ── CTA ── */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 7 }, px: { xs: 2, md: 4 }, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Ready to Start Your MBBS in Kyrgyzstan?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', md: '1.2rem' } }}>
                        Affordable fees, WHO-recognized degree, English-medium education, and a clear path to your medical career — let us guide you every step of the way.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} href="/contact" variant="contained" size="large" className="btn-glow"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, bgcolor: 'white', color: 'primary.dark', '&:hover': { bgcolor: 'grey.100' } }}>
                            Book Free Consultation
                        </Button>
                        <Button component={Link} href="/contact" variant="outlined" size="large"
                            sx={{ px: { xs: 3, md: 5 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                            Apply Now
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Box>
    );
}
