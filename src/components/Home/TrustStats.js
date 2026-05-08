'use client';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

const stats = [
    { value: 99, suffix: '%', label: 'Visa Success Rate' },
    { value: 1000, suffix: '+', label: 'Students Successfully Placed' },
    { value: 2000, suffix: '+', label: 'Partner Universities' },
    { value: 15, suffix: '+', label: 'Destination Countries' },
];

function AnimatedCounter({ targetValue, suffix, duration = 2000 }) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated) {
                        setHasAnimated(true);

                        const startTime = Date.now();
                        const startValue = 0;

                        const animate = () => {
                            const currentTime = Date.now();
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);

                            // Easing function for smooth animation (easeOutQuart)
                            const easeOut = 1 - Math.pow(1 - progress, 4);
                            const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOut);

                            setCount(currentValue);

                            if (progress < 1) {
                                requestAnimationFrame(animate);
                            } else {
                                setCount(targetValue);
                            }
                        };

                        requestAnimationFrame(animate);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => {
            if (counterRef.current) {
                observer.unobserve(counterRef.current);
            }
        };
    }, [targetValue, duration, hasAnimated]);

    return (
        <span ref={counterRef}>
            {count.toLocaleString()}{suffix}
        </span>
    );
}

export default function TrustStats() {
    return (
        <Box sx={{ borderBottom: 1, borderColor: 'rgba(255,255,255,0.05)', bgcolor: 'background.paper', py: { xs: 4, md: 6 } }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 2, md: 4 }} justifyContent="center" alignItems="center">
                    {stats.map((stat) => (
                        <Grid item xs={6} md={3} key={stat.label} sx={{ textAlign: 'center' }}>
                            <Typography variant="h3" color="primary" sx={{ fontWeight: 700, mb: 0.5, fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3rem' } }}>
                                <AnimatedCounter targetValue={stat.value} suffix={stat.suffix} />
                            </Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' } }}>
                                {stat.label}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
