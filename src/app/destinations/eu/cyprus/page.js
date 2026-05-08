'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page was moved to /destinations/others/northern-cyprus
export default function RedirectToCyprus() {
    const router = useRouter();
    useEffect(() => {
        router.replace('/destinations/others/northern-cyprus');
    }, [router]);
    return null;
}
