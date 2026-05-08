import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for mobile carousel logic.
 * @param {number} totalItems - Total number of items in the carousel.
 * @param {boolean} autoPlay - Whether auto-play is enabled by default.
 * @param {number} interval - Auto-play interval in ms.
 */
export const useMobileCarousel = (totalItems, autoPlay = true, interval = 3000) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [isInteracting, setIsInteracting] = useState(false);
    const scrollContainerRef = useRef(null);

    // Auto-scroll effect
    useEffect(() => {
        let intervalId;
        if (isPlaying && !isInteracting && totalItems > 0) {
            intervalId = setInterval(() => {
                const nextSlide = (currentSlide + 1) % totalItems;
                scrollToSlide(nextSlide);
            }, interval);
        }
        return () => clearInterval(intervalId);
    }, [isPlaying, isInteracting, currentSlide, totalItems, interval]);

    // Handle scroll events to update currentSlide state
    const handleScroll = useCallback(() => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollLeft = container.scrollLeft;
            const itemWidth = container.children[0]?.offsetWidth || 0;
            if (itemWidth > 0) {
                const newSlide = Math.round(scrollLeft / itemWidth);
                if (newSlide !== currentSlide && newSlide < totalItems) {
                    setCurrentSlide(newSlide);
                }
            }
        }
    }, [currentSlide, totalItems]);

    // Helper to scroll to a specific slide
    const scrollToSlide = useCallback((index) => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            // Determine scroll position based on child offset
            const child = container.children[index];
            if (child) {
                // If it's a grid with gap, using offsetLeft is usually correct relative to parent
                container.scrollTo({
                    left: child.offsetLeft,
                    behavior: 'smooth'
                });
                setCurrentSlide(index);
            }
        }
    }, []);

    const handleNext = useCallback(() => {
        // If we want infinite loop, and we are at the last item
        // We probably want to scroll to the first item WITHOUT rewinding visual
        // But the standard implementation just rewinds.

        // Custom infinite logic requires the component to handle clones.
        // If this hook is generic, it just wraps around.
        const next = (currentSlide + 1) % totalItems;
        scrollToSlide(next);
    }, [currentSlide, totalItems, scrollToSlide]);

    const handlePrev = useCallback(() => {
        const prev = (currentSlide - 1 + totalItems) % totalItems;
        scrollToSlide(prev);
    }, [currentSlide, totalItems, scrollToSlide]);

    const togglePlay = useCallback(() => {
        setIsPlaying(prev => !prev);
    }, []);

    // Interaction handlers to pause auto-play while touching/hovering
    const handleTouchStart = useCallback(() => {
        setIsInteracting(true);
    }, []);

    const handleTouchEnd = useCallback(() => {
        // Add a small delay before resuming to prevent immediate jump if user just flicked
        setTimeout(() => {
            setIsInteracting(false);
        }, 1000);
    }, []);

    // Also handle mouse enter/leave for desktop users who might use this hook
    const handleMouseEnter = useCallback(() => setIsInteracting(true), []);
    const handleMouseLeave = useCallback(() => setIsInteracting(false), []);

    return {
        currentSlide,
        isPlaying,
        isInteracting,
        scrollContainerRef,
        handleScroll,
        handleNext,
        handlePrev,
        togglePlay,
        scrollToSlide,
        handleTouchStart,
        handleTouchEnd,
        handleMouseEnter,
        handleMouseLeave
    };
};
