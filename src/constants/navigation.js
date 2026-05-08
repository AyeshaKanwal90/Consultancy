export const NAV_LINKS = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    {
        name: 'Services',
        href: '/services',
        dropdown: [
            { name: 'Study Abroad', href: '/services/study-abroad' },
            { name: 'Work Visa', href: '/services/work-visa' },
            { name: 'Visit Visa', href: '/services/visit-visa' },
            { name: 'Immigration', href: '/services/immigration' },
        ],
    },
    {
        name: 'Destinations',
        href: '/destinations',
        // Detailed structure for custom components to use
        dropdownData: {
            majorHubs: [
                { name: 'Canada', href: '/destinations/hubs/canada' },
                { name: 'United Kingdom', href: '/destinations/hubs/uk' },
                { name: 'United States of America', href: '/destinations/hubs/usa' },
                { name: 'Australia', href: '/destinations/hubs/australia' },
                { name: 'New Zealand', href: '/destinations/hubs/new-zealand' },
            ],
            others: [
                { name: 'Kyrgyzstan', href: '/destinations/others/kyrgyzstan' },
                { name: 'Northern Cyprus', href: '/destinations/others/northern-cyprus' },
                { name: 'Turkey', href: '/destinations/others/turkey' },
            ],
            eu: [
                { name: 'Belgium', href: '/destinations/eu/belgium' },
                { name: 'France', href: '/destinations/eu/france' },
                { name: 'Germany', href: '/destinations/eu/germany' },
                { name: 'Lithuania', href: '/destinations/eu/lithuania' },
                { name: 'Finland', href: '/destinations/eu/finland' },
                { name: 'Sweden', href: '/destinations/eu/sweden' },
                { name: 'Ireland', href: '/destinations/eu/ireland' },
                { name: 'Malta', href: '/destinations/eu/malta' },
                { name: 'Netherlands', href: '/destinations/eu/netherlands' },
            ]
        }
    },
    { name: 'Scholarships', href: '/scholarships' },
    { name: 'Blog / News', href: '/blog' },
];
