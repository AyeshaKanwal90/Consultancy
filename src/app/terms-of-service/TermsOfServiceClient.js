'use client';
import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Grid from '@mui/material/Grid';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import GavelIcon from '@mui/icons-material/Gavel';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const sections = [
    {
        id: '01',
        title: 'Introduction and Acceptance',
        content: (
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9 }}>
                Welcome to Hifan Global Consultants ("we," "us," or "our"). These Terms of Service ("Terms") govern your use of our website (<strong>hifanconsultants.com</strong>) and your engagement with our consultancy services.
                <br /><br />
                By signing a retainer agreement, paying a consultation fee, or using our services, you agree to be bound by these Terms. If you do not agree, please do not proceed with our services.
            </Typography>
        ),
    },
    {
        id: '02',
        title: 'Scope of Services',
        content: (
            <Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9, mb: 2 }}>
                    Hifan Global Consultants provides specialized advisory and processing facilitation in the following areas:
                </Typography>
                {[
                    {
                        label: 'A. Study Visa Consultancy',
                        points: [
                            'Career counseling and university selection.',
                            'Assistance with admission applications and scholarship guidance.',
                            'Student visa application filing and interview preparation.',
                        ],
                    },
                    {
                        label: 'B. Business Immigration',
                        points: [
                            'Consultancy for investor visas, entrepreneur programs, and business establishment abroad.',
                            'Guidance on documentation regarding net worth, source of funds, and business plans.',
                        ],
                    },
                    {
                        label: 'C. Skilled & Professional Migration',
                        points: [
                            'Consultancy for immigration based on academic and professional qualifications (e.g., General Skilled Migration, Express Entry).',
                            'Assistance with skills assessments and points-based system applications.',
                        ],
                    },
                    {
                        label: 'D. Work Visa Consultancy',
                        points: [
                            'Guidance on work permit applications and employment-based visas.',
                            'Note: We are a consultancy, not a recruitment agency. We do not guarantee job placement abroad unless explicitly stated in a specific written agreement.',
                        ],
                    },
                    {
                        label: 'E. Visit Visa Consultancy',
                        points: [
                            'Processing for tourist, family visit, and business visit visas.',
                        ],
                    },
                ].map((category, i) => (
                    <Box key={i} sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" fontWeight={700} color="primary" sx={{ mb: 0.5, fontSize: '0.875rem' }}>
                            {category.label}
                        </Typography>
                        <List dense disablePadding>
                            {category.points.map((p, j) => (
                                <ListItem key={j} sx={{ px: 0, py: 0.3 }}>
                                    <ListItemIcon sx={{ minWidth: 20 }}>
                                        <FiberManualRecordIcon sx={{ fontSize: 6, color: 'primary.main' }} />
                                    </ListItemIcon>
                                    <ListItemText primary={p} primaryTypographyProps={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.7 }} />
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                ))}
            </Box>
        ),
    },
    {
        id: '03',
        title: 'No Guarantee Disclaimer',
        content: (
            <Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9, mb: 2 }}>
                    Hifan Global Consultants acts solely as an advisor and facilitator.
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,160,0,0.07)', borderLeft: '4px solid', borderColor: 'warning.main' }}>
                        <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5, fontSize: '0.875rem' }}>Final Authority</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.85rem' }}>
                            The granting of any visa, permit, or citizenship is at the sole discretion of the respective government authorities (e.g., UK Home Office, USCIS, IRCC, Australian Department of Home Affairs).
                        </Typography>
                    </Paper>
                    <Paper elevation={0} sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,160,0,0.07)', borderLeft: '4px solid', borderColor: 'warning.main' }}>
                        <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5, fontSize: '0.875rem' }}>No Guarantees</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.85rem' }}>
                            We do not and cannot guarantee the success of any application. Previous success rates (e.g., 99%) are statistical representations of past performance and do not guarantee future results for your specific case.
                        </Typography>
                    </Paper>
                </Box>
            </Box>
        ),
    },
    {
        id: '04',
        title: 'Client Obligations',
        content: (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {[
                    {
                        title: 'Provide Truthful Information',
                        desc: 'All information provided in assessment forms and applications must be accurate, current, and complete.',
                        warn: false,
                    },
                    {
                        title: 'Submit Genuine Documents',
                        desc: 'You represent that all documents submitted (degrees, transcripts, bank statements, work experience letters) are genuine and authentic.',
                        warn: false,
                    },
                    {
                        title: 'Zero Tolerance Policy',
                        desc: 'Hifan Global Consultants has a zero-tolerance policy for fraud. If you provide fake, forged, or doctored documents, we reserve the right to terminate your services immediately without refund and may report the incident to relevant authorities.',
                        warn: true,
                    },
                    {
                        title: 'Timeliness',
                        desc: 'You agree to provide requested documents and attend required appointments (biometrics, medicals, interviews) within the timelines set by us or the immigration authorities. Failure to do so may result in application refusal.',
                        warn: false,
                    },
                ].map((item, i) => (
                    <Paper key={i} elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: item.warn ? 'error.main' : 'divider', bgcolor: item.warn ? 'rgba(211,47,47,0.05)' : 'transparent' }}>
                        <Typography variant="subtitle2" fontWeight={700} color={item.warn ? 'error.main' : 'primary'} sx={{ mb: 0.5, fontSize: '0.875rem' }}>{item.title}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.85rem' }}>{item.desc}</Typography>
                    </Paper>
                ))}
            </Box>
        ),
    },
    {
        id: '05',
        title: 'Fees, Payments, and Refunds',
        content: (
            <Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2 }}>
                    {[
                        { title: 'Consultancy Fees', desc: 'Our professional fees are agreed upon in advance and outlined in your specific invoice or retainer agreement.' },
                        { title: 'Non-Refundable Policy', desc: 'Unless otherwise specified in a separate written agreement, all service fees paid to Hifan Global Consultants are non-refundable. This applies regardless of whether the visa is granted, rejected, or if you choose to withdraw your application.' },
                    ].map((item, i) => (
                        <Paper key={i} elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                            <Typography variant="subtitle2" fontWeight={700} color="primary" sx={{ mb: 0.5, fontSize: '0.875rem' }}>{item.title}</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.85rem' }}>{item.desc}</Typography>
                        </Paper>
                    ))}
                </Box>
                <Typography variant="subtitle2" fontWeight={700} color="primary" sx={{ mb: 1, fontSize: '0.875rem' }}>Third-Party Costs</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1, lineHeight: 1.8, fontSize: '0.85rem' }}>You are exclusively responsible for all third-party costs, including but not limited to:</Typography>
                <List dense disablePadding>
                    {[
                        'Embassy/Government application fees.',
                        'University application fees.',
                        'Medical examination costs.',
                        'English language test fees (IELTS/PTE).',
                        'Courier and notarization charges.',
                    ].map((item, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 0.3 }}>
                            <ListItemIcon sx={{ minWidth: 20 }}><FiberManualRecordIcon sx={{ fontSize: 6, color: 'primary.main' }} /></ListItemIcon>
                            <ListItemText primary={item} primaryTypographyProps={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.7 }} />
                        </ListItem>
                    ))}
                </List>
            </Box>
        ),
    },
    {
        id: '06',
        title: 'Limitation of Liability',
        content: (
            <Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9, mb: 2 }}>
                    To the fullest extent permitted by law, Hifan Global Consultants shall not be liable for any direct, indirect, incidental, or consequential damages resulting from:
                </Typography>
                <List dense disablePadding>
                    {[
                        'Visa refusals caused by changes in immigration laws, policies, or caps after your application submission.',
                        'Rejections due to adverse security checks, medical inadmissibility, or prior undisclosed immigration history.',
                        'Delays in processing times by universities or government bodies.',
                        'Loss of documents by third-party couriers or postal services.',
                    ].map((item, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 0.4 }}>
                            <ListItemIcon sx={{ minWidth: 20 }}><FiberManualRecordIcon sx={{ fontSize: 6, color: 'primary.main' }} /></ListItemIcon>
                            <ListItemText primary={item} primaryTypographyProps={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.7 }} />
                        </ListItem>
                    ))}
                </List>
            </Box>
        ),
    },
    {
        id: '07',
        title: 'Intellectual Property',
        content: (
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9 }}>
                All content provided by us, including our website text, logos, assessment tools, and application checklists, is the intellectual property of Hifan Global Consultants. You may not copy, distribute, or use this content for commercial purposes without our express written consent.
            </Typography>
        ),
    },
    {
        id: '08',
        title: 'Termination',
        content: (
            <Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9, mb: 2 }}>
                    We reserve the right to terminate our services immediately if:
                </Typography>
                <List dense disablePadding>
                    {[
                        'You breach these Terms.',
                        'You are found to be involved in fraudulent activities.',
                        'You behave abusively or threateningly toward our staff.',
                    ].map((item, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 0.4 }}>
                            <ListItemIcon sx={{ minWidth: 20 }}><FiberManualRecordIcon sx={{ fontSize: 6, color: 'primary.main' }} /></ListItemIcon>
                            <ListItemText primary={item} primaryTypographyProps={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.7 }} />
                        </ListItem>
                    ))}
                </List>
            </Box>
        ),
    },
    {
        id: '09',
        title: 'Governing Law and Jurisdiction',
        content: (
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.9 }}>
                These Terms shall be governed by and construed in accordance with the laws of <strong>Pakistan</strong>. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in <strong>Lahore, Pakistan</strong>.
            </Typography>
        ),
    },
    {
        id: '10',
        title: 'Contact Information',
        content: (
            <Grid container spacing={2}>
                {[
                    { icon: <LocationOnIcon color="primary" sx={{ fontSize: 18 }} />, label: 'Address', value: '477/A, Revenue Housing Society, Lahore, Pakistan' },
                    { icon: <PhoneIcon color="primary" sx={{ fontSize: 18 }} />, label: 'Phone', value: '+92 339 404 0831' },
                    { icon: <EmailIcon color="primary" sx={{ fontSize: 18 }} />, label: 'Email', value: 'info@hifanconsultants.com' },
                ].map((item, i) => (
                    <Grid item xs={12} sm={4} key={i}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                            <Box sx={{ p: 0.75, borderRadius: 1.5, bgcolor: 'rgba(20,184,166,0.1)', flexShrink: 0 }}>{item.icon}</Box>
                            <Box>
                                <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.7rem', display: 'block' }}>{item.label}</Typography>
                                <Typography variant="body2" fontWeight={600} sx={{ fontSize: '0.85rem' }}>{item.value}</Typography>
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        ),
    },
];

export default function TermsOfServiceClient() {
    return (
        <Box sx={{ py: { xs: 4, md: 8 } }}>
            <Container maxWidth="md">
                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                        <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(20,184,166,0.1)' }}>
                            <GavelIcon color="primary" sx={{ fontSize: 40 }} />
                        </Box>
                    </Box>
                    <Typography
                        variant="h2"
                        component="h1"
                        fontWeight={700}
                        sx={{ fontSize: { xs: '1.6rem', sm: '2rem', md: '2.6rem' }, color: 'primary.main', mb: 1 }}
                    >
                        Terms of Service
                    </Typography>
                    <Chip
                        label="Effective Date: January 01, 2024"
                        size="small"
                        variant="outlined"
                        color="primary"
                        sx={{ fontSize: '0.75rem' }}
                    />
                </Box>

                {/* Sections */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 3 } }}>
                    {sections.map((section, i) => (
                        <Paper
                            key={i}
                            elevation={0}
                            sx={{ p: { xs: 2.5, md: 4 }, borderRadius: { xs: 2, md: 3 }, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                <Chip
                                    label={section.id}
                                    size="small"
                                    color="primary"
                                    sx={{ fontWeight: 800, fontSize: '0.72rem', height: 24, minWidth: 36 }}
                                />
                                <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
                                    {section.title}
                                </Typography>
                            </Box>
                            <Divider sx={{ mb: 2, borderColor: 'rgba(255,255,255,0.06)' }} />
                            {section.content}
                        </Paper>
                    ))}
                </Box>

                {/* Footer note */}
                <Paper
                    elevation={0}
                    sx={{
                        mt: { xs: 3, md: 4 },
                        p: { xs: 2, md: 3 },
                        borderRadius: 2,
                        bgcolor: 'rgba(20,184,166,0.05)',
                        border: '1px solid',
                        borderColor: 'primary.main',
                        textAlign: 'center',
                    }}
                >
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.82rem', lineHeight: 1.8 }}>
                        By engaging with Hifan Global Consultants, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                        <br />
                        <strong style={{ color: '#14b8a6' }}>Hifan Global Consultants</strong> — Building Trust. Compelling the Youth.
                    </Typography>
                </Paper>
            </Container>
        </Box>
    );
}

