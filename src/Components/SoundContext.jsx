import React, { createContext, useContext, useState, useCallback } from 'react';

const SoundContext = createContext();

// Base64 encoded short sound effects (tiny beeps)
const SOUNDS = {
    click: 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU',
    hover: 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU',
    success: 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU',
};

export const SoundProvider = ({ children }) => {
    const [isMuted, setIsMuted] = useState(true); // Muted by default
    const [volume, setVolume] = useState(0.3);

    const playSound = useCallback((type = 'click') => {
        if (isMuted) return;

        try {
            // Create oscillator for simple beep sounds
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Different frequencies for different sounds
            const frequencies = {
                click: 800,
                hover: 600,
                success: 1000,
            };

            oscillator.frequency.value = frequencies[type] || 800;
            oscillator.type = 'sine';

            gainNode.gain.value = volume * 0.1;
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio not supported or blocked
        }
    }, [isMuted, volume]);

    const toggleMute = () => setIsMuted(prev => !prev);

    return (
        <SoundContext.Provider value={{ isMuted, toggleMute, playSound, volume, setVolume }}>
            {children}
        </SoundContext.Provider>
    );
};

export const useSound = () => {
    const context = useContext(SoundContext);
    if (!context) {
        return { isMuted: true, toggleMute: () => { }, playSound: () => { }, volume: 0, setVolume: () => { } };
    }
    return context;
};

export default SoundContext;
