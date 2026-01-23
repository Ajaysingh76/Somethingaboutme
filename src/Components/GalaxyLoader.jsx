import React, { useEffect, useState } from 'react';

const GalaxyLoader = ({ onComplete }) => {
    const [fading, setFading] = useState(false);

    useEffect(() => {
        // Wait for 3 seconds then start fading out
        const timer = setTimeout(() => {
            setFading(true);
            // Wait for fade text/animation to finish before unmounting
            setTimeout(onComplete, 1000);
        }, 2500);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#010114] transition-opacity duration-1000 ${fading ? 'opacity-0' : 'opacity-100'}`}>
            <div className="sun">
                {/* Orbit 1 - Fast, Cyan */}
                <div className="orbit orbit-1">
                    <div className="planet-holder">
                        <div className="planet planet-1"></div>
                    </div>
                </div>

                {/* Orbit 2 - Slow, Orange */}
                <div className="orbit orbit-2">
                    <div className="planet-holder">
                        <div className="planet planet-2"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GalaxyLoader;
