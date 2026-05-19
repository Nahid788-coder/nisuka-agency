import { motion } from 'framer-motion';

export function FadeIn({ children, delay = 0, y = 40, duration = 0.8 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration, delay, ease: [0.4, 0, 0.2, 1] }}
        >
            {children}
        </motion.div>
    );
}

export function SlideIn({ children, delay = 0, x = -40 }) {
    return (
        <motion.div
            initial={{ opacity: 0, x }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
        >
            {children}
        </motion.div>
    );
}

export function ScaleIn({ children, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] }}
        >
            {children}
        </motion.div>
    );
}

export function StaggerWords({ text, delay = 0 }) {
    const words = text.split(' ');
    return (
        <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.07, delayChildren: delay }}
            style={{ display: 'inline-block' }}
        >
            {words.map((w, i) => (
                <motion.span
                    key={i}
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                    style={{ display: 'inline-block', marginRight: '0.25em' }}
                >
                    {w}
                </motion.span>
            ))}
        </motion.span>
    );
}

export function CountUp({ to, suffix = '', duration = 2 }) {
    return (
        <motion.span
            initial={{ value: 0 }}
            whileInView={{ value: to }}
            viewport={{ once: true }}
            transition={{ duration, ease: [0.4, 0, 0.2, 1] }}
        >
            {(latest) => `${Math.round(latest)}${suffix}`}
        </motion.span>
    );
}
