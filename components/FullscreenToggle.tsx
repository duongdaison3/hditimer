
import React, { useState, useEffect } from 'react';

const ArrowsPointingOutIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M3.75 3.75a.75.75 0 011.06 0L8.25 7.19V4.5a.75.75 0 011.5 0v4.5a.75.75 0 01-.75.75h-4.5a.75.75 0 010-1.5h2.69L3.75 4.81a.75.75 0 010-1.06zM15.75 3.75a.75.75 0 011.06 0l3.44 3.44h-2.69a.75.75 0 010-1.5h4.5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0V7.19l-3.44 3.44a.75.75 0 01-1.06-1.06zM3.75 15.75a.75.75 0 011.06 0l3.44 3.44v-2.69a.75.75 0 011.5 0v4.5a.75.75 0 01-.75.75h-4.5a.75.75 0 010-1.5h2.69l-3.44-3.44a.75.75 0 010-1.06zm13.12 0a.75.75 0 011.06 0l3.44 3.44v-2.69a.75.75 0 011.5 0v4.5a.75.75 0 01-.75.75h-4.5a.75.75 0 010-1.5h2.69l-3.44-3.44a.75.75 0 010-1.06z" clipRule="evenodd" />
    </svg>
);

const ArrowsPointingInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75v1.5h1.5a.75.75 0 010 1.5H9.75V9a.75.75 0 01-1.5 0V8.25H6.75a.75.75 0 010-1.5h1.5V5.25A.75.75 0 019 4.5zm6.75 0a.75.75 0 01.75.75v1.5h1.5a.75.75 0 010 1.5h-1.5V9a.75.75 0 01-1.5 0V8.25h-1.5a.75.75 0 010-1.5h1.5V5.25a.75.75 0 01.75-.75zM9 15a.75.75 0 01.75.75v1.5h1.5a.75.75 0 010 1.5H9.75v1.5a.75.75 0 01-1.5 0v-1.5H6.75a.75.75 0 010-1.5h1.5V15.75A.75.75 0 019 15zm6.75 0a.75.75 0 01.75.75v1.5h1.5a.75.75 0 010 1.5h-1.5v1.5a.75.75 0 01-1.5 0v-1.5h-1.5a.75.75 0 010-1.5h1.5V15.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
    </svg>
);

export const FullscreenToggle: React.FC = () => {
    const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);

    const handleFullscreenChange = () => {
        setIsFullscreen(!!document.fullscreenElement);
    };

    useEffect(() => {
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    const toggleFullscreen = async () => {
        if (!isFullscreen) {
            try {
                await document.documentElement.requestFullscreen();
            } catch (err) {
                console.error(`Error attempting to enable full-screen mode: ${(err as Error).message}`);
            }
        } else {
            try {
                await document.exitFullscreen();
            } catch (err) {
                console.error(`Error attempting to exit full-screen mode: ${(err as Error).message}`);
            }
        }
    };

    return (
        <button
            onClick={toggleFullscreen}
            className="p-2 rounded-full bg-navy-light dark:bg-navy-dark text-navy-deep dark:text-navy-light hover:bg-navy-medium dark:hover:bg-navy-deep/50 transition-colors"
            aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'}
        >
            {isFullscreen ? (
                <ArrowsPointingInIcon className="h-6 w-6" />
            ) : (
                <ArrowsPointingOutIcon className="h-6 w-6" />
            )}
        </button>
    );
};
