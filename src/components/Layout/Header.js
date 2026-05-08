'use client';
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/constants/navigation';
import Image from 'next/image';

// ─── Desktop Destinations Mega-Menu ─────────────────────────────────────────
function DestinationsMegaMenu({ data, onClose }) {
    const { majorHubs, eu, others } = data;
    const columns = [
        { label: 'Major Hubs', items: majorHubs },
        { label: 'European Union', items: eu },
        { label: 'Others', items: others },
    ];
    return (
        <Paper
            elevation={8}
            sx={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                mt: 1,
                p: 3,
                borderRadius: 2,
                display: 'flex',
                gap: 4,
                width: 'fit-content',
                maxWidth: 'calc(100vw - 32px)',
                bgcolor: 'background.paper',
                zIndex: 1300,
            }}
        >
            {columns.map((col) => (
                <Box key={col.label} sx={{ minWidth: 160 }}>
                    <Typography variant="caption" fontWeight={700} color="primary" sx={{ textTransform: 'uppercase', letterSpacing: 1, display: 'block', mb: 1 }}>
                        {col.label}
                    </Typography>
                    {col.items.map((item) => (
                        <Button
                            key={item.name}
                            component={Link}
                            href={item.href}
                            onClick={onClose}
                            sx={{
                                display: 'block',
                                textAlign: 'left',
                                color: 'text.primary',
                                fontSize: '0.85rem',
                                py: 0.4,
                                px: 1,
                                minWidth: 0,
                                textTransform: 'none',
                                '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
                            }}
                        >
                            {item.name}
                        </Button>
                    ))}
                </Box>
            ))}
        </Paper>
    );
}

// ─── Desktop Simple Dropdown ─────────────────────────────────────────────────
function SimpleDropdown({ items, onClose }) {
    return (
        <Paper
            elevation={8}
            sx={{
                position: 'absolute',
                top: '100%',
                left: 0,
                mt: 1,
                py: 1,
                borderRadius: 2,
                minWidth: 200,
                bgcolor: 'background.paper',
                zIndex: 1300,
            }}
        >
            {items.map((item) => (
                <Button
                    key={item.name}
                    component={Link}
                    href={item.href}
                    onClick={onClose}
                    sx={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'left',
                        color: 'text.primary',
                        px: 2,
                        py: 0.75,
                        fontSize: '0.875rem',
                        textTransform: 'none',
                        '&:hover': { color: 'primary.main', bgcolor: 'rgba(20,184,166,0.06)' },
                    }}
                >
                    {item.name}
                </Button>
            ))}
        </Paper>
    );
}

// ─── Main Header ─────────────────────────────────────────────────────────────
export default function Header() {
    const pathname = usePathname();
    const [openMenu, setOpenMenu] = React.useState(null); // name of open desktop dropdown
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [mobileExpanded, setMobileExpanded] = React.useState({}); // { [name]: bool }
    const [mobileDestinationGroups, setMobileDestinationGroups] = React.useState({}); // { [groupKey]: bool }

    const handleDesktopOpen = (name) => setOpenMenu(name);
    const handleDesktopClose = () => setOpenMenu(null);
    const toggleMobile = () => setMobileOpen((p) => !p);
    const toggleMobileSection = (name) =>
        setMobileExpanded((p) => ({ ...p, [name]: !p[name] }));
    const toggleMobileDestinationGroup = (groupKey) =>
        setMobileDestinationGroups((p) => ({ ...p, [groupKey]: !p[groupKey] }));

    const isActive = (href) => pathname === href;

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: 'background.paper',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                zIndex: 1200,
            }}
        >
            <Toolbar sx={{ px: { xs: 2, md: 4 }, minHeight: { xs: 60, md: 70 }, overflowX: 'clip' }}>

                {/* Logo */}
                <Box component={Link} href="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexGrow: 1 }}>
                    {/* Fixed-height wrapper keeps navbar size unchanged while showing full logo */}
                    <Box
                        sx={{
                            position: 'relative',
                            width: { xs: 180, sm: 220, md: 320 },
                            height: { xs: 52, sm: 62, md: 90 },
                            flexShrink: 0,
                            overflow: 'hidden',
                        }}
                    >
                        <Image src="/images/HIFAN-LOGO.png" alt="Hifan Global Logo" fill style={{ objectFit: 'contain', objectPosition: 'left center' }} />
                    </Box>
                </Box>

                {/* ── Desktop Nav ── */}
                <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
                    {NAV_LINKS.map((link) => {
                        const hasDropdown = link.dropdown || link.dropdownData;
                        const isOpen = openMenu === link.name;

                        if (!hasDropdown) {
                            return (
                                <Button
                                    key={link.name}
                                    component={Link}
                                    href={link.href}
                                    sx={{
                                        color: isActive(link.href) ? 'primary.main' : 'text.primary',
                                        fontWeight: isActive(link.href) ? 700 : 500,
                                        fontSize: '0.875rem',
                                        textTransform: 'none',
                                        px: 1.5,
                                        '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
                                    }}
                                >
                                    {link.name}
                                </Button>
                            );
                        }

                        return (
                            <Box
                                key={link.name}
                                sx={{ position: 'relative' }}
                                onMouseEnter={() => handleDesktopOpen(link.name)}
                                onMouseLeave={handleDesktopClose}
                            >
                                <Button
                                    endIcon={<ExpandMoreIcon sx={{ fontSize: '1rem !important', transition: '0.2s', transform: isOpen ? 'rotate(180deg)' : 'none' }} />}
                                    sx={{
                                        color: isOpen ? 'primary.main' : 'text.primary',
                                        fontWeight: 500,
                                        fontSize: '0.875rem',
                                        textTransform: 'none',
                                        px: 1.5,
                                        '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
                                    }}
                                >
                                    {link.name}
                                </Button>

                                {isOpen && (
                                    link.dropdownData
                                        ? <DestinationsMegaMenu data={link.dropdownData} onClose={handleDesktopClose} />
                                        : <SimpleDropdown items={link.dropdown} onClose={handleDesktopClose} />
                                )}
                            </Box>
                        );
                    })}

                    <Button
                        component={Link}
                        href="/contact"
                        variant="contained"
                        color="primary"
                        size="small"
                        sx={{ ml: 1.5, px: 2.5, py: 1, fontWeight: 600, textTransform: 'none', borderRadius: 2, fontSize: '0.875rem' }}
                    >
                        Contact Us
                    </Button>
                </Box>

                {/* ── Mobile Hamburger ── */}
                <IconButton
                    onClick={toggleMobile}
                    sx={{ display: { xs: 'flex', md: 'none' }, color: 'text.primary' }}
                    aria-label="open menu"
                >
                    <MenuIcon />
                </IconButton>
            </Toolbar>

            {/* ── Mobile Drawer ── */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={toggleMobile}
                PaperProps={{
                    sx: { width: 280, bgcolor: 'background.paper', pt: 1 }
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, pb: 1 }}>
                    <IconButton onClick={toggleMobile} sx={{ color: 'text.primary' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />

                <List disablePadding>
                    {NAV_LINKS.map((link) => {
                        const hasDropdown = link.dropdown || link.dropdownData;
                        const isExpanded = mobileExpanded[link.name];
                        const destinationGroups = link.dropdownData
                            ? [
                                { label: 'Major Hubs', key: 'majorHubs', items: link.dropdownData.majorHubs || [] },
                                { label: 'European Union', key: 'eu', items: link.dropdownData.eu || [] },
                                { label: 'Others', key: 'others', items: link.dropdownData.others || [] },
                            ]
                            : [];

                        return (
                            <React.Fragment key={link.name}>
                                <ListItem disablePadding>
                                    {hasDropdown ? (
                                        <ListItemButton onClick={() => toggleMobileSection(link.name)} sx={{ py: 1.5, px: 2.5 }}>
                                            <ListItemText
                                                primary={link.name}
                                                primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem', color: 'text.primary' }}
                                            />
                                            {isExpanded ? <ExpandLessIcon sx={{ color: 'primary.main', fontSize: 20 }} /> : <ExpandMoreIcon sx={{ color: 'text.secondary', fontSize: 20 }} />}
                                        </ListItemButton>
                                    ) : (
                                        <ListItemButton
                                            component={Link}
                                            href={link.href}
                                            onClick={toggleMobile}
                                            sx={{ py: 1.5, px: 2.5 }}
                                        >
                                            <ListItemText
                                                primary={link.name}
                                                primaryTypographyProps={{
                                                    fontWeight: isActive(link.href) ? 700 : 500,
                                                    color: isActive(link.href) ? 'primary.main' : 'text.primary',
                                                    fontSize: '0.95rem',
                                                }}
                                            />
                                        </ListItemButton>
                                    )}
                                </ListItem>

                                {hasDropdown && (
                                    <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                                        <List disablePadding>
                                            {link.dropdownData
                                                ? destinationGroups.map((group) => {
                                                    const groupKey = `${link.name}-${group.key}`;
                                                    const isGroupExpanded = mobileDestinationGroups[groupKey];
                                                    return (
                                                        <React.Fragment key={group.key}>
                                                            <ListItemButton
                                                                onClick={() => toggleMobileDestinationGroup(groupKey)}
                                                                sx={{ pl: 4, pr: 2.5, py: 0.9 }}
                                                            >
                                                                <ListItemText
                                                                    primary={group.label}
                                                                    primaryTypographyProps={{
                                                                        fontSize: '0.85rem',
                                                                        fontWeight: 600,
                                                                        color: 'text.secondary',
                                                                    }}
                                                                />
                                                                {isGroupExpanded
                                                                    ? <ExpandLessIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                                                                    : <ExpandMoreIcon sx={{ color: 'text.secondary', fontSize: 18 }} />}
                                                            </ListItemButton>

                                                            <Collapse in={Boolean(isGroupExpanded)} timeout="auto" unmountOnExit>
                                                                <List disablePadding>
                                                                    {group.items.map((item) => (
                                                                        <ListItemButton
                                                                            key={item.name}
                                                                            component={Link}
                                                                            href={item.href}
                                                                            onClick={toggleMobile}
                                                                            sx={{ pl: 6, py: 0.7 }}
                                                                        >
                                                                            <ListItemText
                                                                                primary={item.name}
                                                                                primaryTypographyProps={{ fontSize: '0.82rem', color: 'text.secondary' }}
                                                                            />
                                                                        </ListItemButton>
                                                                    ))}
                                                                </List>
                                                            </Collapse>
                                                        </React.Fragment>
                                                    );
                                                })
                                                : link.dropdown.map((item) => (
                                                    <ListItemButton
                                                        key={item.name}
                                                        component={Link}
                                                        href={item.href}
                                                        onClick={toggleMobile}
                                                        sx={{ pl: 4, py: 0.75 }}
                                                    >
                                                        <ListItemText
                                                            primary={item.name}
                                                            primaryTypographyProps={{ fontSize: '0.85rem', color: 'text.secondary' }}
                                                        />
                                                    </ListItemButton>
                                                ))}
                                        </List>
                                    </Collapse>
                                )}
                                <Divider sx={{ borderColor: 'rgba(255,255,255,0.04)' }} />
                            </React.Fragment>
                        );
                    })}
                </List>

                <Box sx={{ p: 2.5 }}>
                    <Button
                        component={Link}
                        href="/contact"
                        variant="contained"
                        fullWidth
                        onClick={toggleMobile}
                        sx={{ py: 1.25, fontWeight: 700, textTransform: 'none', borderRadius: 2, fontSize: '0.95rem' }}
                    >
                        Contact Us
                    </Button>
                </Box>
            </Drawer>
        </AppBar>
    );
}
