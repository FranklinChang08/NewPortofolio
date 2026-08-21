"use client";

import { motion } from "framer-motion";

const directions = {
    up: {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
    },

    down: {
        initial: { opacity: 0, y: -24 },
        animate: { opacity: 1, y: 0 },
    },

    left: {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
    },

    right: {
        initial: { opacity: 0, x: -24 },
        animate: { opacity: 1, x: 0 },
    },

    none: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
    },
};

const tags = {
    div: motion.div,
    section: motion.section,
    article: motion.article,
    header: motion.header,
    footer: motion.footer,
    main: motion.main,
    nav: motion.nav,
    span: motion.span,
    p: motion.p,
    h1: motion.h1,
    h2: motion.h2,
    h3: motion.h3,
    ul: motion.ul,
    li: motion.li,
};

export default function FadeIn({
    children,
    className = "",
    as = "div",

    direction = "up",
    delay = 0,
    duration = 0.6,
    distance = 24,

    // Berapa persen elemen harus terlihat
    // sebelum animasi dijalankan
    amount = 0.2,

    disabled = false,
}) {
    const selectedDirection =
        directions[direction] || directions.up;

    const MotionTag = tags[as] || motion.div;

    let initial = {
        ...selectedDirection.initial,
    };

    const animate = {
        ...selectedDirection.animate,
    };

    // Custom distance
    if (direction === "up") {
        initial.y = distance;
    }

    if (direction === "down") {
        initial.y = -distance;
    }

    if (direction === "left") {
        initial.x = distance;
    }

    if (direction === "right") {
        initial.x = -distance;
    }

    // Jika animasi dimatikan
    if (disabled) {
        return (
            <div className={className}>
                {children}
            </div>
        );
    }

    return (
        <MotionTag
            className={className}
            initial={initial}
            whileInView={animate}
            viewport={{
                once: true,
                amount: amount,
            }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </MotionTag>
    );
}