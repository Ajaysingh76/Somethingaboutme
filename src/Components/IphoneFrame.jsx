import React from 'react';

const IphoneFrame = ({ children }) => {
    return (
        <div className="relative mx-auto border-gray-800 bg-gray-800 border-[8px] rounded-[1.5rem] h-[300px] w-[160px] md:h-[400px] md:w-[200px] shadow-xl">
            <div className="w-[80px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20"></div>
            <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[10px] top-[72px] rounded-l-lg"></div>
            <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[10px] top-[108px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -right-[10px] top-[80px] rounded-r-lg"></div>
            <div className="rounded-[1.2rem] overflow-hidden w-full h-full bg-black">
                {children}
            </div>
        </div>
    );
};

export default IphoneFrame;
