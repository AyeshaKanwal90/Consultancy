'use client';
import { useEffect, useState, useRef } from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Box } from '@mui/material';

export default function AnimatedCheckIcon({ delay = 0, color = "primary", fontSize = "inherit" }) {
    const [isChecked, setIsChecked] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);
    const iconRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated) {
                        setHasAnimated(true);
                        // First show the circle, then after delay show the check
                        setTimeout(() => {
                            setIsChecked(true);
                        }, delay);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (iconRef.current) {
            observer.observe(iconRef.current);
        }

        return () => {
            if (iconRef.current) {
                observer.unobserve(iconRef.current);
            }
        };
    }, [hasAnimated, delay]);

    return (
        <Box ref={iconRef} sx={{ display: 'inline-flex', position: 'relative' }}>
            {!isChecked ? (
                <RadioButtonUncheckedIcon
                    color={color}
                    fontSize={fontSize}
                    sx={{
                        animation: hasAnimated ? 'fadeIn 0.3s ease-in' : 'none',
                        '@keyframes fadeIn': {
                            from: { opacity: 0, transform: 'scale(0.8)' },
                            to: { opacity: 1, transform: 'scale(1)' }
                        }
                    }}
                />
            ) : (
                <CheckCircleIcon
                    color={color}
                    fontSize={fontSize}
                    sx={{
                        animation: 'checkIn 0.4s ease-out',
                        '@keyframes checkIn': {
                            '0%': {
                                opacity: 0,
                                transform: 'scale(0.5) rotate(-45deg)'
                            },
                            '50%': {
                                transform: 'scale(1.1) rotate(5deg)'
                            },
                            '100%': {
                                opacity: 1,
                                transform: 'scale(1) rotate(0deg)'
                            }
                        }
                    }}
                />
            )}
        </Box>
    );
}
