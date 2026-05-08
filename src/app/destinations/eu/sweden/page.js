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
import Divider from '@mui/material/Divider';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SchoolIcon from '@mui/icons-material/School';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import Link from 'next/link';
import Image from 'next/image';
import MobileSlider from '@/components/MobileSlider';

const MOBILE_FAQ_LIMIT = 3;

const swedenUniversities = [
    { name: 'Lund University', note: "One of Scandinavia's oldest and highly respected universities.", badge: 'Top Ranked' },
    { name: 'Uppsala University', note: 'Known for research excellence and academic standards.', badge: 'Research' },
    { name: 'Stockholm University', note: 'Strong programs in sciences and humanities.', badge: 'Research' },
    { name: 'KTH Royal Institute of Technology', note: 'Leading engineering and IT university.', badge: 'Engineering' },
    { name: 'Blekinge Institute of Technology', note: 'Excellent for engineering and technology disciplines.', badge: 'Tech' },
];

export default function StudyInSweden() {
    const [showAllFaqs, setShowAllFaqs] = React.useState(false);
    const faqs = [
        { q: "Is IELTS mandatory?", a: "Most programs require English proof. Some may accept previous English-medium education, but IELTS is generally recommended." },
        { q: "Can spouse work in Sweden?", a: "Yes! Spouses of students are legally allowed to work full-time in Sweden." },
        { q: "Is a medical test required?", a: "No, a medical test is usually not required for the Swedish student visa." },
        { q: "How much bank statement is required?", a: "It depends on tuition + living costs + family members. Generally 30–35 lac PKR is recommended for Pakistani applicants." },
        { q: "Can I apply to multiple universities?", a: "Yes, you can apply to up to 4 different programs/universities with a single application fee of SEK 900." }
    ];
    return (
        <Box sx={{ py: { xs: 5, md: 10 } }}>
            <Container maxWidth="lg">

                {/* 🟦 HERO SECTION */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 8 } }}>
                    <Typography
                        variant="h2"
                        component="h1"
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            color: 'primary.main',
                            fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3rem' },
                            lineHeight: 1.3,
                        }}
                    >
                        Study in Sweden – World-Class Education with Family Visa Options
                    </Typography>
                    <Typography
                        variant="h5"
                        sx={{
                            mb: 3,
                            color: 'text.secondary',
                            maxWidth: '900px',
                            mx: 'auto',
                            fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.5rem' },
                        }}
                    >
                        Get admission to top Swedish universities with English-taught programs, work rights for spouses, and a smooth visa process.
                    </Typography>

                    <Grid container spacing={1.5} justifyContent="center" sx={{ mb: 3 }}>
                        {[
                            "Apply to 4 universities with one application fee",
                            "Study in English – No Swedish language barrier",
                            "Spouse/Both work allowed",
                            "No medical test required",
                            "Fresh bank statement",
                            "High visa success potential"
                        ].map((item, index) => (
                            <Grid item xs={12} sm={6} md="auto" key={index}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: { xs: 1, md: 1.5 },
                                        bgcolor: 'rgba(20, 184, 166, 0.1)',
                                        borderRadius: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                    }}
                                >
                                    <CheckCircleIcon color="primary" sx={{ mr: 1, fontSize: { xs: 18, md: 20 }, flexShrink: 0 }} />
                                    <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                        {item}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    <Button
                        component={Link}
                        href="/contact"
                        variant="contained"
                        size="large"
                        sx={{
                            px: { xs: 3, md: 5 },
                            py: { xs: 1, md: 1.5 },
                            fontSize: { xs: '0.9rem', md: '1.2rem' },
                            fontWeight: 600,
                            borderRadius: 2,
                            boxShadow: '0 4px 14px 0 rgba(20, 184, 166, 0.39)',
                            '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 6px 20px rgba(20, 184, 166, 0.23)' }
                        }}
                    >
                        Start Your Sweden Application Today
                    </Button>
                </Box>

                {/* 🟦 WHY STUDY IN SWEDEN? */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}
                    >
                        Why Study in Sweden?
                    </Typography>
                    <Grid container spacing={{ xs: 3, md: 4 }}>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ pr: { md: 4 } }}>
                                <Typography variant="body1" paragraph sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' }, lineHeight: 1.8, textAlign: 'justify' }}>
                                    Sweden is one of Europe's most innovative and research-driven countries. It offers internationally recognized degrees, practical learning, and strong career opportunities. Swedish education emphasizes independent thinking, research, and real-world problem solving.
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 600, mt: 2, mb: 1, color: 'primary.main', fontSize: { xs: '1rem', md: '1.25rem' } }}>
                                    Key Advantages:
                                </Typography>
                                <List dense>
                                    {[
                                        "Globally ranked universities",
                                        "Focus on sustainability & innovation",
                                        "English-taught Bachelor's & Master's programs",
                                        "Safe, inclusive, and modern society",
                                        "Strong post-study career exposure",
                                        "Opportunity to apply with family"
                                    ].map((text, index) => (
                                        <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
                                            <ListItemIcon sx={{ minWidth: 32 }}>
                                                <VerifiedUserIcon color="primary" fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={text}
                                                primaryTypographyProps={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ height: { xs: 220, sm: 300, md: '100%' }, minHeight: { md: 360 }, position: 'relative', borderRadius: 3, overflow: 'hidden', boxShadow: 3 }}>
                                <Image
                                    src="/images/Uppsala-Sweden.jpg"
                                    alt="Uppsala University Sweden"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* 🟦 TOP UNIVERSITIES */}
                <Box sx={{ mb: { xs: 3, md: 10 }, bgcolor: 'background.paper', p: { xs: 3, sm: 4, md: 6 }, borderRadius: { xs: 2, md: 4 }, boxShadow: 1 }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: { xs: 2, md: 4 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}
                    >
                        Top Universities in Sweden
                    </Typography>
                    <Typography variant="body1" sx={{ textAlign: 'center', mb: { xs: 2, md: 5 }, maxWidth: '800px', mx: 'auto', fontSize: { xs: '0.9rem', md: '1rem' } }}>
                        Sweden is home to prestigious institutions with most programs available in English.
                    </Typography>
                    <UniCarousel universities={swedenUniversities} />
                </Box>

                {/* 🟦 TUITION & COSTS */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: { xs: 3, md: 4 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}
                    >
                        Tuition Fees & Cost of Living
                    </Typography>

                    <Grid container spacing={{ xs: 2, md: 4 }}>
                        {/* Tuition Fees */}
                        <Grid item xs={12} md={6}>
                            <Paper sx={{ p: { xs: 2.5, md: 4 }, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <AccountBalanceIcon color="primary" sx={{ fontSize: { xs: 26, md: 32 }, mr: 1.5 }} />
                                    <Typography variant="h5" fontWeight={600} sx={{ fontSize: { xs: '1rem', md: '1.5rem' } }}>
                                        Tuition Fees (Non-EU)
                                    </Typography>
                                </Box>
                                <List dense>
                                    <ListItem disablePadding sx={{ mb: 1.5, display: 'block' }}>
                                        <Typography variant="subtitle1" fontWeight={600} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Bachelor's & Master's</Typography>
                                        <Typography variant="body2" color="text.secondary">SEK 80,000 – 150,000 per year</Typography>
                                    </ListItem>
                                    <ListItem disablePadding sx={{ mb: 1.5, display: 'block' }}>
                                        <Typography variant="subtitle1" fontWeight={600} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>Application Portal Fee</Typography>
                                        <Typography variant="body2" color="text.secondary">SEK 900 (One-time, covers 4 programs)</Typography>
                                    </ListItem>
                                    <ListItem disablePadding sx={{ mb: 1.5, display: 'block' }}>
                                        <Typography variant="subtitle1" fontWeight={600} sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}>PhD Programs</Typography>
                                        <Typography variant="body2" color="text.secondary">Often tuition-free and may include a salary.</Typography>
                                    </ListItem>
                                </List>
                                <Paper sx={{ p: { xs: 1.5, md: 2 }, bgcolor: 'secondary.main', color: 'info.contrastText', mt: 1.5, borderRadius: 2 }}>
                                    <Typography variant="subtitle2" fontWeight={600}>Before Visa Approval:</Typography>
                                    <Typography variant="body2">Students usually pay only one semester fee (approx. SEK 55,000 – 75,000) before applying for residence permit.</Typography>
                                </Paper>
                            </Paper>
                        </Grid>

                        {/* Cost of Living */}
                        <Grid item xs={12} md={6}>
                            <Paper sx={{ p: { xs: 2.5, md: 4 }, height: '100%', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <AttachMoneyIcon color="primary" sx={{ fontSize: { xs: 26, md: 32 }, mr: 1.5 }} />
                                    <Typography variant="h5" fontWeight={600} sx={{ fontSize: { xs: '1rem', md: '1.5rem' } }}>
                                        Cost of Living
                                    </Typography>
                                </Box>
                                <Typography variant="body2" paragraph>
                                    The Swedish Migration Authority requires proof of approx. <strong>SEK 10,656 per month</strong>.
                                </Typography>

                                <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', mb: 2 }}>
                                    <tbody>
                                        {[
                                            ["Accommodation", "4,900 SEK"],
                                            ["Food", "2,716 SEK"],
                                            ["Local Transport", "650 SEK"],
                                            ["Phone/Internet", "400 SEK"],
                                            ["Miscellaneous", "1,964 SEK"],
                                            ["Total", "10,656 SEK"]
                                        ].map(([label, cost], i) => (
                                            <Box component="tr" key={i} sx={{ borderBottom: i < 5 ? '1px solid #eee' : 'none' }}>
                                                <Box component="td" sx={{ py: 0.75, fontWeight: label === 'Total' ? 700 : 400, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{label}</Box>
                                                <Box component="td" sx={{ py: 0.75, textAlign: 'right', fontWeight: label === 'Total' ? 700 : 400, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>{cost}</Box>
                                            </Box>
                                        ))}
                                    </tbody>
                                </Box>
                                <Typography variant="caption" color="text.secondary">
                                    *For Pakistani applicants, a fresh bank statement of approx. 30–35 lac PKR is often recommended.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* 🟦 SCHOLARSHIPS */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Paper sx={{ p: { xs: 3, sm: 4, md: 6 }, bgcolor: 'primary.main', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                        <Typography variant="h4" fontWeight={700} gutterBottom sx={{ textAlign: 'center', fontSize: { xs: '1.3rem', md: '2rem' } }}>
                            Scholarships
                        </Typography>
                        <Typography variant="body1" textAlign="center" sx={{ mb: 3, opacity: 0.9, fontSize: { xs: '0.9rem', md: '1rem' } }}>
                            Sweden offers excellent scholarship opportunities for international students.
                        </Typography>
                        <Grid container spacing={2} justifyContent="center">
                            {[
                                "Swedish Institute Scholarships (Government-funded, may cover tuition + living)",
                                "Lund University Global Scholarship (Partial/Full tuition waiver)",
                                "University-specific scholarships (Up to 100% coverage)"
                            ].map((item, i) => (
                                <Grid item xs={12} md={4} key={i}>
                                    <Box sx={{ p: { xs: 1.5, md: 2 }, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2, height: '100%', textAlign: 'center' }}>
                                        <Typography variant="body2" fontWeight={600} sx={{ fontSize: { xs: '0.83rem', md: '0.875rem' } }}>{item}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                        <Typography variant="body2" textAlign="center" sx={{ mt: 2.5, fontStyle: 'italic', opacity: 0.8, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                            ⚠ Even with scholarships, financial proof for living expenses is required.
                        </Typography>
                    </Paper>
                </Box>

                {/* 🟦 ADMISSION & VISA */}
                <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: { xs: 3, md: 10 } }}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} gutterBottom color="primary" sx={{ fontSize: { xs: '1.2rem', md: '2rem' } }}>
                            Admission Requirements
                        </Typography>
                        <List dense>
                            {[
                                "Completed previous qualification (High School for Bachelor's, Bachelor's for Master's)",
                                "English proficiency test (IELTS or equivalent)",
                                "Attested academic documents",
                                "Valid passport",
                                "Statement of Purpose (if required)",
                                "Financial proof",
                                "Health insurance (mandatory)"
                            ].map((req, i) => (
                                <ListItem key={i} sx={{ px: 0, py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}>
                                        <CheckCircleIcon color="primary" fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={req}
                                        primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '1rem' } }}
                                    />
                                </ListItem>
                            ))}
                        </List>
                        <Box sx={{ mt: 2, p: { xs: 1.5, md: 2 }, bgcolor: 'primary.main', borderRadius: 2 }}>
                            <Typography variant="subtitle2" fontWeight={600} sx={{ fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                                Applications are submitted through addmissions.se portal.
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h4" fontWeight={700} gutterBottom color="primary" sx={{ fontSize: { xs: '1.2rem', md: '2rem' } }}>
                            Visa & Family
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ mt: 1, fontSize: { xs: '0.95rem', md: '1rem' } }}>
                            Student Visa / Residence Permit
                        </Typography>
                        <Typography variant="body2" paragraph sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                            For programs longer than 3 months. Fees: Main Applicant SEK 1,500 | Spouse SEK 1,500 | Child SEK 750.
                        </Typography>

                        <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ mt: 2, display: 'flex', alignItems: 'center', fontSize: { xs: '0.95rem', md: '1rem' } }}>
                            <FamilyRestroomIcon sx={{ mr: 1 }} color="primary" /> Study with Family
                        </Typography>
                        <Typography variant="body2" paragraph sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>
                            Sweden allows students to apply with spouse and children.
                        </Typography>
                        <List dense>
                            {[
                                "Spouse can legally work full-time",
                                "Children can attend school",
                                "Same visa process (financial proof required for all)",
                                "Strong option for long-term stay"
                            ].map((item, i) => (
                                <ListItem key={i} sx={{ px: 0, py: 0.25 }}>
                                    <ListItemIcon sx={{ minWidth: 28 }}>
                                        <CheckCircleIcon color="secondary" fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item}
                                        primaryTypographyProps={{ fontSize: { xs: '0.85rem', md: '1rem' } }}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </Grid>
                </Grid>

                {/* 🟦 PROCESS */}
                <Box sx={{ mb: { xs: 3, md: 10 } }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: { xs: 3, md: 6 }, textAlign: 'center', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' } }}
                    >
                        Application Process
                    </Typography>
                    <Grid container spacing={{ xs: 2, md: 4 }}>
                        {[
                            { step: 1, title: "Profile Assessment", desc: "Check eligibility & finances." },
                            { step: 2, title: "Portal Creation", desc: "Create account on national portal." },
                            { step: 3, title: "Pay App Fee", desc: "SEK 900 → Apply to 4 programs." },
                            { step: 4, title: "Submit Documents", desc: "Upload attested docs & English test." },
                            { step: 5, title: "Admission Offer", desc: "Receive offer letter." },
                            { step: 6, title: "Pay Semester Fee", desc: "Pay 1st semester tuition." },
                            { step: 7, title: "Visa Application", desc: "Apply for residence permit." },
                            { step: 8, title: "Fly to Sweden", desc: "Visa approval & travel! 🇸🇪" }
                        ].map((item, i) => (
                            <Grid item xs={6} sm={6} md={3} key={i}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: { xs: 2, md: 3 },
                                        border: '1px solid #eee',
                                        borderRadius: 3,
                                        textAlign: 'center',
                                        height: '100%',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                >
                                    <Box sx={{ position: 'absolute', top: -10, right: -10, width: 60, height: 60, bgcolor: 'primary.light', borderRadius: '50%', opacity: 0.2 }} />
                                    <Typography variant="h2" color="primary.main" sx={{ opacity: 0.1, position: 'absolute', top: 10, left: 15, fontWeight: 700, fontSize: { xs: '2.5rem', md: '3.75rem' } }}>
                                        {item.step}
                                    </Typography>
                                    <AssignmentTurnedInIcon color="primary" sx={{ fontSize: { xs: 28, md: 40 }, mb: 1, position: 'relative', zIndex: 1 }} />
                                    <Typography variant="h6" fontWeight={600} gutterBottom sx={{ position: 'relative', zIndex: 1, fontSize: { xs: '0.8rem', md: '1.25rem' } }}>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ position: 'relative', zIndex: 1, fontSize: { xs: '0.75rem', md: '0.875rem' } }}>
                                        {item.desc}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* 🟦 FAQs */}
                <Box sx={{ mb: { xs: 3, md: 10 }, maxWidth: '800px', mx: 'auto' }}>
                    <Typography
                        variant="h4"
                        fontWeight={700}
                        gutterBottom
                        sx={{ textAlign: 'center', mb: { xs: 3, md: 4 }, fontSize: { xs: '1.3rem', md: '2rem' } }}
                    >
                        Frequently Asked Questions
                    </Typography>
                    {faqs.map((faq, i) => {
                        const isHiddenOnMobile = !showAllFaqs && i >= MOBILE_FAQ_LIMIT;
                        return (
                            <Box key={i} sx={{ mb: 1, display: { xs: isHiddenOnMobile ? 'none' : 'block', md: 'block' } }}>
                                <Accordion elevation={0} sx={{ border: '1px solid #eee', '&:before': { display: 'none' } }}>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ py: { xs: 0.5, md: 1 } }}>
                                        <Typography fontWeight={600} sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>{faq.q}</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails sx={{ pt: 0 }}>
                                        <Typography color="text.secondary" sx={{ fontSize: { xs: '0.85rem', md: '0.875rem' } }}>{faq.a}</Typography>
                                    </AccordionDetails>
                                </Accordion>
                            </Box>
                        );
                    })}
                    {faqs.length > MOBILE_FAQ_LIMIT && (
                        <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'center', mt: 1 }}>
                            <Button size="small" variant="outlined" color="primary" onClick={() => setShowAllFaqs(v => !v)}
                                sx={{ borderRadius: 3, fontSize: '0.78rem', textTransform: 'none', px: 3 }}>
                                {showAllFaqs ? 'Show fewer FAQs' : `Show all ${faqs.length} FAQs`}
                            </Button>
                        </Box>
                    )}
                </Box>

                {/* 🟦 CTA FOOTER */}
                <Box sx={{ textAlign: 'center', py: { xs: 5, md: 8 }, px: { xs: 2, md: 2 }, bgcolor: 'primary.dark', color: 'white', borderRadius: { xs: 2, md: 4 } }}>
                    <Typography variant="h3" fontWeight={700} gutterBottom sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.4rem' } }}>
                        Ready to Study in Sweden?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: '700px', mx: 'auto', fontSize: { xs: '0.9rem', md: '1.25rem' } }}>
                        Let our expert consultants guide you from admission to visa approval — including family applications.
                    </Typography>
                    <Button
                        component={Link}
                        href="/contact"
                        variant="contained"
                        size="large"
                        sx={{
                            px: { xs: 3, md: 6 },
                            py: { xs: 1, md: 2 },
                            fontSize: { xs: '0.9rem', md: '1.2rem' },
                            fontWeight: 700,
                            bgcolor: 'white',
                            color: 'primary.dark',
                            '&:hover': { bgcolor: 'grey.100' }
                        }}
                    >
                        Book Your Free Consultation
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}
