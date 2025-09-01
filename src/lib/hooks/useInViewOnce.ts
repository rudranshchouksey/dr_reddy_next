import { useEffect, useRef, useState } from 'react';

export const useInViewOnce = (threshold = 0.3) => {
    const ref = useRef<HTMLElement | null>(null);
    const [inView, setInView] = useState(false);
    const hasTriggered = useRef(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || hasTriggered.current) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !hasTriggered.current) {
                setInView(true);
                hasTriggered.current = true;
                observer.unobserve(node);
            }
        }, { threshold });

        observer.observe(node);

        return () => {
            if (node) {
                observer.unobserve(node);
            }
        };
    }, [threshold]);

    return { ref, inView };
};