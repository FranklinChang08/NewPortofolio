'use client';

import { useEffect, useState, useRef } from 'react';

export default function Loading({ onFinish, isContentReady }) {
    const [progress, setProgress] = useState(0);
    const [showFlip, setShowFlip] = useState(false);
    const [flippedPanels, setFlippedPanels] = useState([]);

    const hasReachedHundred = useRef(false);
    const progressInterval = useRef(null);
    const totalPanels = 7;


    // 1. Fake progress sampai 90%
    useEffect(() => {
        if (hasReachedHundred.current) return;


        progressInterval.current = setInterval(() => {
            setProgress(prev => {
                if (prev >= 90) {
                    return 90;
                }
                const newProgress = prev + Math.random() * 20;
                return newProgress;
            });
        }, 100);

        return () => {
            if (progressInterval.current) {
                clearInterval(progressInterval.current);
            }
        };
    }, []); // EMPTY dependency array - hanya run sekali

    // 2. Ketika content ready, jump ke 100%
    useEffect(() => {

        if (isContentReady && !hasReachedHundred.current) {
            hasReachedHundred.current = true;

            // Stop fake progress
            if (progressInterval.current) {
                clearInterval(progressInterval.current);
            }

            setProgress(100);

            // Delay lalu mulai flip
            setTimeout(() => {
                setShowFlip(true);
            }, 500);
        }
    }, [isContentReady]);

    // 3. Flip Animation
    useEffect(() => {
        if (!showFlip) return;


        for (let i = 0; i < totalPanels; i++) {
            setTimeout(() => {
                setFlippedPanels(prev => [...prev, i]);
            }, i * 150);
        }

        setTimeout(() => {
            if (typeof onFinish === 'function') {
                onFinish();
            }
        }, (totalPanels * 150) + 600);

    }, [showFlip]);

    return (
        <>
            {/* Loading Bar */}
            {!showFlip && (
                <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center">
                    <h1 className="font-bebas-neue text-black text-4xl font-bold mb-8">Loading...</h1>

                    <div className="w-80 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="font-montserrat h-full bg-black transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <p className="text-black text-lg mt-4">
                        {Math.floor(progress)}%
                    </p>
                </div>
            )}

            {/* Flip Animation Panels */}
            {showFlip && (
                <div className="fixed inset-0 z-50 pointer-events-none">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: `repeat(${totalPanels}, 1fr)`,
                            width: '100vw',
                            height: '100vh',
                        }}
                    >
                        {Array.from({ length: totalPanels }).map((_, i) => {
                            const isFlipped = flippedPanels.includes(i);

                            return (
                                <div
                                    key={i}
                                    style={{
                                        backgroundColor: 'white',
                                        transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                        transformStyle: 'preserve-3d',
                                        backfaceVisibility: 'hidden',
                                        transformOrigin: 'left center',
                                        transform: isFlipped ? 'rotateY(-90deg)' : 'rotateY(0deg)',
                                    }}
                                />
                            );
                        })}
                    </div>
                </div>
            )}
        </>
    );
}