'use client';
import * as React from 'react';
import { useRef, useEffect, useState } from 'react';

/**
 * FadeInSection — wraps children and fades them in (+ slides up) when they
 * enter the viewport, using IntersectionObserver. Zero extra dependencies.
 *
 * Usage:
 *   <FadeInSection>
 *     <YourComponent />
 *   </FadeInSection>
 *
 * Props:
 *   delay  — CSS transition-delay string, e.g. '0.1s' (default '0s')
 *   offset — rootMargin for IntersectionObserver (default '-60px')
 */
export default function FadeInSection({ children, delay = '0s', offset = '-60px' }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el); // fire once
                }
            },
            { rootMargin: `0px 0px ${offset} 0px`, threshold: 0 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [offset]);

    return (
        <div
            ref={ref}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(28px)',
                transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
                willChange: 'opacity, transform',
            }}
        >
            {children}
        </div>
    );
}
