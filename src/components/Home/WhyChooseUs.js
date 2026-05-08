'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import PublicIcon from '@mui/icons-material/Public';
import SchoolIcon from '@mui/icons-material/School';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import Divider from '@mui/material/Divider';

const reasons = [
    {
        title: 'Global Network',
        description: 'Access to niche and ranked universities worldwide, ensuring the best fit for your academic goals.',
        icon: <PublicIcon fontSize="large" sx={{ color: 'primary.main' }} />
    },
    {
        title: 'Scholarship Experts',
        description: 'Dedicated focus on financial aid opportunities to make international education affordable.',
        icon: <SchoolIcon fontSize="large" sx={{ color: 'primary.main' }} />
    },
    {
        title: 'End-to-End Support',
        description: 'Comprehensive guidance from initial counseling to visa filing and departure preparation.',
        icon: <SupportAgentIcon fontSize="large" sx={{ color: 'primary.main' }} />
    }
];

export default function WhyChooseUs() {
    return (
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
            <Container maxWidth="md">
                <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
                    <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 600, letterSpacing: 1, fontSize: { xs: '0.7rem', md: '1.25rem' } }}>
                        WHY CHOOSE HIFAN?
                    </Typography>
                    <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.75rem' } }}>
                        Your Trusted Partner
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {reasons.map((reason, index) => (
                        <React.Fragment key={index}>
                            <Box sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'row' },
                                alignItems: 'center',
                                textAlign: { xs: 'center', md: 'left' },
                                gap: 2,
                                py: 2
                            }}>
                                <Box sx={{
                                    p: 2,
                                    borderRadius: '50%',
                                    bgcolor: 'rgba(20, 184, 166, 0.1)',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexShrink: 0
                                }}>
                                    {reason.icon}
                                </Box>
                                <Box>
                                    <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 700, fontSize: { xs: '1rem', md: '1.5rem' } }}>
                                        {reason.title}
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                        {reason.description}
                                    </Typography>
                                </Box>
                            </Box>
                            {index < reasons.length - 1 && (
                                <Divider sx={{ borderColor: 'primary.main', borderBottomWidth: 2, width: '100%' }} />
                            )}
                        </React.Fragment>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}
