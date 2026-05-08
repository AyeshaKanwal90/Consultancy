'use client';
import * as React from 'react';
import { Box, Container, Grid, Typography, Stack, TextField, Button, Paper } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useTheme } from '@mui/material/styles';

export default function ContactContent() {
    const theme = useTheme();

    return (
        <Box sx={{ py: { xs: 5, md: 8 } }}>
            <Container maxWidth="lg">
                <Typography variant="h2" align="center" gutterBottom
                    sx={{ mb: { xs: 4, md: 6 }, fontSize: { xs: '1.8rem', sm: '2.4rem', md: '3.75rem' } }}>
                    Contact Us
                </Typography>

                {/* Top Section: 3 Icons */}
                <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mb: { xs: 4, md: 8 } }} justifyContent="center">
                    <Grid item xs={12} md={4}>
                        <Stack alignItems="center" spacing={2}>
                            <PhoneIcon color="primary" sx={{ fontSize: 48 }} />
                            <Typography variant="h6" color="text.primary">Phone</Typography>
                            <Typography variant="body1" color="text.secondary">+923394040831</Typography>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Stack alignItems="center" spacing={2}>
                            <EmailIcon color="primary" sx={{ fontSize: 48 }} />
                            <Typography variant="h6" color="text.primary">Email</Typography>
                            <Typography variant="body1" color="text.secondary">info@hifanconsultants.com</Typography>
                        </Stack>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Stack alignItems="center" spacing={2}>
                            <LocationOnIcon color="primary" sx={{ fontSize: 48 }} />
                            <Typography variant="h6" color="text.primary">Location</Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                19-CL, Block B, Abdalians Housing Society, lahore
                            </Typography>
                        </Stack>
                    </Grid>
                </Grid>

                {/* Bottom Section: Map & Form */}
                <Grid container spacing={{ xs: 3, md: 6 }}>
                    {/* Left: Map */}
                    <Grid item xs={12} md={6}>
                        <Box
                            sx={{
                                height: { xs: 260, md: 500 },
                                width: '100%',
                                borderRadius: 2,
                                overflow: 'hidden',
                                border: `1px solid ${theme.palette.divider}`
                            }}
                        >
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                style={{ border: 0 }}
                                src="https://www.google.com/maps?q=19-CL%2C%20Block%20B%2C%20Abdalians%20Housing%20Society%2C%20Lahore&output=embed"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </Box>
                    </Grid>

                    {/* Right: Contact Form */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: { xs: 2.5, md: 4 }, borderRadius: { xs: 2, md: 4 }, bgcolor: 'background.paper' }}>
                            <Typography variant="h5" color="text.primary" gutterBottom sx={{ mb: 3 }}>
                                Get In Touch
                            </Typography>
                            <form noValidate autoComplete="off">
                                <Grid container spacing={3}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="First Name"
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Last Name"
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Email"
                                            variant="outlined"
                                            type="email"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Phone"
                                            variant="outlined"
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Message"
                                            variant="outlined"
                                            multiline
                                            rows={4}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Button
                                            variant="contained"
                                            size="large"
                                            fullWidth
                                            startIcon={<EmailIcon />}
                                            sx={{
                                                mt: 1,
                                                bgcolor: 'primary.main',
                                                '&:hover': {
                                                    bgcolor: 'primary.dark',
                                                }
                                            }}
                                        >
                                            Send Message
                                        </Button>
                                    </Grid>
                                </Grid>
                            </form>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
