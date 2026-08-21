import React, { useEffect, useState, useCallback, useRef } from 'react';
import { IoClose } from "react-icons/io5";

function Modal({ isOpen, onClose, title, children }) {
    const [isAnimating, setIsAnimating] = useState(false);
    const [shouldRender, setShouldRender] = useState(false);
    const rafRef = useRef(null);

    const handleClose = useCallback(() => {
        setIsAnimating(false);
        // Tunggu animasi selesai sebelum benar-benar unmount & panggil onClose
        setTimeout(() => {
            onClose();
        }, 300);
    }, [onClose]);

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') handleClose();
        };

        if (isOpen) {
            setShouldRender(true);
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';

            rafRef.current = requestAnimationFrame(() => {
                rafRef.current = requestAnimationFrame(() => setIsAnimating(true));
            });
        } else {
            setIsAnimating(false);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isOpen, handleClose]);

    useEffect(() => {
        if (!isOpen && shouldRender) {
            const timeout = setTimeout(() => setShouldRender(false), 300);
            return () => clearTimeout(timeout);
        }
    }, [isOpen, shouldRender]);

    if (!shouldRender) return null;

    return (
        <>
            <div
                className={`fixed top-0 left-0 w-full h-screen bg-black/10 z-30 transition-opacity duration-300 ${isAnimating ? 'opacity-100 backdrop-blur-sm' : 'opacity-0'
                    }`}
                style={{ willChange: 'opacity' }}
                onClick={handleClose}
            />

            <div
                className={`font-montserrat bg-white rounded-lg text-black border-lg fixed top-8 left-1/2 -translate-x-1/2 z-30 max-w-3xl w-[90%] max-h-[calc(100vh-4rem)] overflow-y-auto scrollbar-hide transition-all duration-300 ${isAnimating
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-95 -translate-y-2'
                    }`}
                style={{ willChange: 'opacity, transform' }}
            >
                <div className="relative">
                    <button
                        className="absolute top-2 right-2 bg-white shadow-md w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out hover:bg-gray-300 hover:text-gray-800 z-10"
                        onClick={handleClose}
                    >
                        <IoClose size={20} />
                    </button>
                    {/* Body */}
                    <div className="modal-body">
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}

export default React.memo(Modal);
