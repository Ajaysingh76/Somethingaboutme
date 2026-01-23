import React from 'react';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { useSound } from './SoundContext';

const SoundToggle = () => {
    const { isMuted, toggleMute, playSound } = useSound();

    const handleClick = () => {
        toggleMute();
        if (isMuted) {
            // Will play after unmuting
            setTimeout(() => playSound('success'), 100);
        }
    };

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white hover:bg-neutral-800 hover:border-purple-500 transition-all duration-300 shadow-lg"
            title={isMuted ? 'Enable Sound Effects' : 'Mute Sound Effects'}
        >
            {isMuted ? <FaVolumeMute size={18} /> : <FaVolumeUp size={18} />}
        </button>
    );
};

export default SoundToggle;
