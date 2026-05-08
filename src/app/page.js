'use client';
import * as React from 'react';
import HeroSection from '@/components/Home/HeroSection';
import TrustStats from '@/components/Home/TrustStats';
import ServicesOverview from '@/components/Home/ServicesOverview';
import FeaturedDestinations from '@/components/Home/FeaturedDestinations';
import OurSimpleProcess from '@/components/Home/OurSimpleProcess';
import WhyChooseUs from '@/components/Home/WhyChooseUs';
import Testimonials from '@/components/Home/Testimonials';

export default function Home() {
    return (
        <>
            <HeroSection />
            <TrustStats />
            <ServicesOverview />
            <FeaturedDestinations />
            <OurSimpleProcess />
            <WhyChooseUs />
            <Testimonials />
        </>
    );
}
