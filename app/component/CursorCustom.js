"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * CustomCursor
 * Black/white arrow-style custom cursor (inspired by the Entis Cursors pack),
 * built with plain JS state + Framer Motion springs.
 *
 * No data-cursor attributes needed — it automatically detects "clickable"
 * elements (links, buttons, inputs, and anything with role="button" or an
 * onclick handler, or whose computed CSS cursor is "pointer") and switches
 * state accordingly.
 *
 * Usage:
 *   1. Drop <CustomCursor /> once near the root of your app, e.g. in
 *      app/layout.jsx inside <body>.
 *   2. Hide the native cursor via globals.css (snippet below).
 */
export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isTextTarget, setIsTextTarget] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isTouch, setIsTouch] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 28, stiffness: 480, mass: 0.5 };
    const x = useSpring(cursorX, springConfig);
    const y = useSpring(cursorY, springConfig);

    const ringSpringConfig = { damping: 22, stiffness: 260, mass: 0.6 };
    const ringX = useSpring(cursorX, ringSpringConfig);
    const ringY = useSpring(cursorY, ringSpringConfig);

    // Tags/roles that count as "clickable" without any custom markup.
    const CLICKABLE_SELECTOR =
        'a, button, input, textarea, select, label, summary, [role="button"], [role="link"], [contenteditable="true"], [onclick]';

    const TEXT_SELECTOR =
        'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]), textarea, [contenteditable="true"]';

    useEffect(() => {
        const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
        if (!hasFinePointer) {
            setIsTouch(true);
            return;
        }

        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!isVisible) setIsVisible(true);

            // Figure out what's under the pointer without requiring any markup.
            const target = e.target;
            if (!target) return;

            const textEl = target.closest?.(TEXT_SELECTOR);
            if (textEl) {
                setIsTextTarget(true);
                setIsHovering(false);
                return;
            }
            setIsTextTarget(false);

            const clickableEl = target.closest?.(CLICKABLE_SELECTOR);
            if (clickableEl) {
                setIsHovering(true);
                return;
            }

            // Fallback: honor an explicit CSS cursor:pointer even on elements
            // that aren't semantically "clickable" tags (e.g. a styled <div>).
            const computed = window.getComputedStyle(target);
            setIsHovering(computed.cursor === "pointer");
        };

        const handlePointerDown = () => setIsPressed(true);
        const handlePointerUp = () => setIsPressed(false);
        const handleLeaveWindow = () => setIsVisible(false);
        const handleEnterWindow = () => setIsVisible(true);

        window.addEventListener("pointermove", moveCursor);
        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("pointerup", handlePointerUp);
        document.addEventListener("mouseleave", handleLeaveWindow);
        document.addEventListener("mouseenter", handleEnterWindow);

        return () => {
            window.removeEventListener("pointermove", moveCursor);
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("pointerup", handlePointerUp);
            document.removeEventListener("mouseleave", handleLeaveWindow);
            document.removeEventListener("mouseenter", handleEnterWindow);
        };
    }, [cursorX, cursorY, isVisible]);

    if (isTouch) return null;

    return (
        <>
            <motion.div
                aria-hidden="true"
                style={{ translateX: ringX, translateY: ringY }}
                animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isHovering ? 1.8 : isTextTarget ? 1.4 : 1,
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-3 -mt-3 h-6 w-6 rounded-full border-2 border-black mix-blend-difference"
            />

            <motion.div
                aria-hidden="true"
                style={{ translateX: x, translateY: y }}
                animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isPressed ? 0.85 : 1,
                    rotate: isHovering ? -8 : 0,
                }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="pointer-events-none fixed left-0 top-0 z-[9999]"
            >
                <ArrowCursorSVG textMode={isTextTarget} />
            </motion.div>
        </>
    );
}

function ArrowCursorSVG({ textMode }) {
    if (textMode) {
        return (
            <svg width="18" height="26" viewBox="0 0 18 26" fill="none">
                <rect x="7" y="1" width="4" height="24" rx="2" fill="#6366f1" stroke="#fff" strokeWidth="1.5" />
            </svg>
        );
    }

    return (
        <svg width="28" height="30" viewBox="0 0 28 30" fill="none">
            <path
                d="M2 1 L2 23 L8 18 L12 27 L16 25 L12 16 L20 16 Z"
                fill="#6366f1"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinejoin="round"
            />
        </svg>
    );
}