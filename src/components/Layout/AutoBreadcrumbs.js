'use client';
import * as React from 'react';
import MuiBreadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// ── Segment → Human-readable label map ───────────────────────────────────────
const LABELS = {
    // top-level
    services: 'Services',
    destinations: 'Destinations',
    about: 'About Us',
    contact: 'Contact',
    blog: 'Blog',
    scholarships: 'Scholarships',

    // services
    'terms-of-service': 'Terms of Service',
    'privacy-policy': 'Privacy Policy',
    'study-abroad': 'Study Abroad',
    'work-visa': 'Work Visa',
    'visit-visa': 'Visit Visa',
    immigration: 'Immigration',

    // destination groups
    eu: 'European Union',
    'major-hubs': 'Major Hubs',
    others: 'Others',

    // EU countries
    germany: 'Germany',
    sweden: 'Sweden',
    france: 'France',
    finland: 'Finland',
    netherlands: 'Netherlands',
    malta: 'Malta',
    cyprus: 'Cyprus',
    lithuania: 'Lithuania',
    ireland: 'Ireland',
    belgium: 'Belgium',
    'northern-cyprus': 'Northern Cyprus',
    kyrgyzstan: 'Kyrgyzstan',
    turkey: 'Turkey',
    'new-zealand': 'New Zealand',
    australia: 'Australia',
    canada: 'Canada',
};

function toLabel(segment) {
    return LABELS[segment] ?? segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

// Segments that act as grouping folders only — no dedicated page, skip from crumbs
const SKIP_SEGMENTS = new Set(['eu', 'major-hubs', 'others', 'hubs']);

// ── Component ────────────────────────────────────────────────────────────────
export default function AutoBreadcrumbs() {
    const pathname = usePathname();

    // Never render on the homepage
    if (!pathname || pathname === '/') return null;

    const segments = pathname.split('/').filter(Boolean);

    // Build crumb list: Home + one crumb per non-skipped segment
    // We still accumulate the full href (including skipped segments) for correct links
    const crumbs = [{ label: 'Home', href: '/' }];
    segments.forEach((seg, i) => {
        const href = '/' + segments.slice(0, i + 1).join('/');
        if (!SKIP_SEGMENTS.has(seg)) {
            crumbs.push({ label: toLabel(seg), href });
        }
    });

    return (
        <Box
            sx={{
                bgcolor: 'background.paper',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                py: { xs: 0.75, md: 1 },
            }}
        >
            <Container maxWidth="lg">
                <MuiBreadcrumbs
                    separator={<NavigateNextIcon fontSize="inherit" sx={{ fontSize: 14, color: 'text.disabled' }} />}
                    aria-label="breadcrumb"
                    sx={{ fontSize: { xs: '0.75rem', md: '0.8rem' } }}
                >
                    {crumbs.map((crumb, i) => {
                        const isLast = i === crumbs.length - 1;
                        return isLast ? (
                            <Typography
                                key={crumb.href}
                                color="primary"
                                sx={{ fontSize: 'inherit', fontWeight: 600 }}
                            >
                                {crumb.label}
                            </Typography>
                        ) : (
                            <Link
                                key={crumb.href}
                                href={crumb.href}
                                style={{
                                    color: 'rgba(255,255,255,0.5)',
                                    textDecoration: 'none',
                                    fontSize: 'inherit',
                                    transition: 'color 0.2s',
                                }}
                                onMouseEnter={(e) => (e.target.style.color = '#14b8a6')}
                                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.5)')}
                            >
                                {crumb.label}
                            </Link>
                        );
                    })}
                </MuiBreadcrumbs>
            </Container>
        </Box>
    );
}
