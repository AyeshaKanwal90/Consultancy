'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

/**
 * MobileSlider — horizontal snap-scroll carousel on mobile, responsive Grid on desktop.
 *
 * @param {React.ReactNode[]} items        - Array of card React nodes (no Grid wrapper needed)
 * @param {number}  mobileCardWidth        - px width of each card in the slider (default 260)
 * @param {object}  desktopGrid            - MUI Grid props: { xs, sm, md, spacing }
 * @param {string}  hint                   - Swipe hint text (set to '' to hide)
 */
export default function MobileSlider({
    items = [],
    mobileCardWidth = 260,
    desktopGrid = { xs: 12, sm: 6, md: 4, spacing: 2 },
    hint = 'swipe for more →',
}) {
    if (!items || items.length === 0) return null;

    const { xs = 12, sm = 6, md = 4, spacing = 2 } = desktopGrid;

    return (
        <>
            {/* ── Mobile: horizontal scroll (hidden md+) ── */}
            <Box sx={{ display: { xs: 'block', md: 'none' }, mx: -1 }}>
                <Box
                    sx={{
                        display: 'flex',
                        overflowX: 'auto',
                        scrollSnapType: 'x mandatory',
                        WebkitOverflowScrolling: 'touch',
                        gap: 1.5,
                        px: 1,
                        pb: 1,
                        // Hide scrollbar on all browsers
                        scrollbarWidth: 'none',
                        '&::-webkit-scrollbar': { display: 'none' },
                        msOverflowStyle: 'none',
                    }}
                >
                    {items.map((item, i) => (
                        <Box
                            key={i}
                            sx={{
                                minWidth: mobileCardWidth,
                                maxWidth: mobileCardWidth,
                                scrollSnapAlign: 'start',
                                flexShrink: 0,
                            }}
                        >
                            {item}
                        </Box>
                    ))}
                </Box>
                {hint && items.length > 1 && (
                    <Typography
                        variant="caption"
                        color="text.disabled"
                        sx={{
                            display: 'block',
                            textAlign: 'center',
                            mt: 0.5,
                            fontSize: '0.65rem',
                            letterSpacing: 0.5,
                            userSelect: 'none',
                        }}
                    >
                        {hint}
                    </Typography>
                )}
            </Box>

            {/* ── Desktop: standard responsive Grid (hidden xs, visible md+) ── */}
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                <Grid container spacing={spacing}>
                    {items.map((item, i) => (
                        <Grid item xs={xs} sm={sm} md={md} key={i}>
                            {item}
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </>
    );
}
