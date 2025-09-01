import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface WhistleNumberAnimationProps {
    from?: number;
    to?: number;
    duration?: number;
    spaceInRight?: string;
}

const WhistleNumberAnimation: React.FC<WhistleNumberAnimationProps> = ({ from = 0, to = 100, duration = 2, spaceInRight }) => {

    const count = useMotionValue(from);
    const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

    useEffect(() => {
        const stepCount = 20;
        const stepDuration = duration / stepCount;
        const stepValue = (to - from) / stepCount;

        let currentStep = 0;

        const interval = setInterval(() => {
            if (currentStep < stepCount) {
                count.set(from + stepValue * (currentStep + 1));
                currentStep += 1;
            } else {
                clearInterval(interval);
            }
        }, stepDuration * 1000);

        return () => clearInterval(interval);
    }, [to, from, count, duration]);

    return (
        <motion.span
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{
                display: "flex",
                alignItems: "center",
                textAlign: "center",
                ...(spaceInRight ? { marginRight: "10px" } : {}),
            }}
        >
            {rounded}
        </motion.span>
    );
};

export default WhistleNumberAnimation;