// export const easeCurve = [0.25, 0.8, 0.25, 1] as [number, number, number, number];
// export const easeCurve = [0.25, 0.8, 0.3, 1] as [number, number, number, number];
export const easeCurve = [0.25, 1, 0.4, 1] as [number, number, number, number];
export const transition = {
    delay: 0.1,
    duration: 1,
    ease: easeCurve,
};

export const fadeInUp = (visible: boolean) => ({
    initial: { opacity: 0, y: 113, visibility: "hidden" },
    animate: {
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 113,
        visibility: visible ? "visible" : "hidden"
    },
    transition,
});