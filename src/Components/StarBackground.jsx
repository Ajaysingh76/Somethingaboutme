import React, { useEffect, useRef } from 'react';

const StarBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resize);
        resize();

        const stars = [];
        const numStars = 200;

        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 0.5, // Variable size
                speed: Math.random() * 0.5 + 0.1, // Variable speed
                opacity: Math.random(),
                twinkleSpeed: Math.random() * 0.05 + 0.01,
                twinkleDir: 1 // 1 for fading in, -1 for fading out
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Deep space gradient background
            const gradient = ctx.createLinearGradient(0, 0, 0, height);
            gradient.addColorStop(0, '#000000'); // Black at top
            gradient.addColorStop(1, '#0f172a'); // Slate-900 at bottom
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            stars.forEach(star => {
                // Move star
                star.y -= star.speed;
                if (star.y < 0) {
                    star.y = height;
                    star.x = Math.random() * width;
                }

                // Twinkle effect
                star.opacity += star.twinkleSpeed * star.twinkleDir;
                if (star.opacity > 1) {
                    star.opacity = 1;
                    star.twinkleDir = -1;
                } else if (star.opacity < 0.2) {
                    star.opacity = 0.2;
                    star.twinkleDir = 1;
                }

                ctx.beginPath();
                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-50 pointer-events-none"
        />
    );
};

export default StarBackground;
