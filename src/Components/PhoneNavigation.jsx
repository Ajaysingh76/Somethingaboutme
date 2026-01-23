import React, { useState, useEffect, useCallback } from 'react';
import { FaUser, FaEnvelope, FaChevronLeft, FaSignal, FaWifi, FaBatteryFull, FaLinkedinIn, FaGithub, FaYoutube, FaTelegram, FaGooglePlay, FaApple, FaAndroid, FaCode, FaBriefcase, FaLaptopCode, FaLayerGroup } from "react-icons/fa";
import { FaXTwitter, FaGamepad } from "react-icons/fa6";
import { GiSnake } from "react-icons/gi";
import { TbGridDots } from "react-icons/tb";
import { BsGrid3X3 } from "react-icons/bs";
import { PROJECTS, HERO_CONTENT, CONTACT } from '../constants';
import nutraizeLogo from '../assets/nutraize-logo.jpg';

// Animated Stars Component
const StarField = () => {
    const stars = Array.from({ length: 50 }).map((_, i) => ({
        id: i, x: Math.random() * 100, y: Math.random() * 100,
        size: Math.random() * 2 + 1, duration: Math.random() * 3 + 2,
    }));
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            {stars.map(star => (
                <div key={star.id} className="absolute rounded-full bg-white animate-pulse"
                    style={{ left: `${star.x}%`, top: `${star.y}%`, width: `${star.size}px`, height: `${star.size}px`, animationDuration: `${star.duration}s` }} />
            ))}
        </div>
    );
};

const PhoneNavigation = () => {
    const [activeApp, setActiveApp] = useState(null);
    const [deviceType, setDeviceType] = useState('ios');

    // === TIC TAC TOE (with AI) ===
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const [ticScore, setTicScore] = useState({ player: 0, ai: 0 });

    const calculateWinner = (squares) => {
        const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        for (let line of lines) {
            const [a, b, c] = line;
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return { winner: squares[a], line };
        }
        return null;
    };

    const result = calculateWinner(board);
    const activeWinner = result?.winner;
    const winningLine = result?.line || [];
    const isDraw = !activeWinner && board.every(Boolean);

    const handleTicClick = (i) => {
        if (board[i] || activeWinner || !isXNext) return;
        const newBoard = [...board];
        newBoard[i] = 'X';
        setBoard(newBoard);
        setIsXNext(false);
    };

    // Simple AI Move
    useEffect(() => {
        if (!isXNext && !activeWinner && !isDraw) {
            const timer = setTimeout(() => {
                const emptySquares = board.map((sq, i) => sq === null ? i : null).filter(i => i !== null);
                if (emptySquares.length > 0) {
                    const randomIndex = emptySquares[Math.floor(Math.random() * emptySquares.length)];
                    const newBoard = [...board];
                    newBoard[randomIndex] = 'O';
                    setBoard(newBoard);
                    setIsXNext(true);
                }
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isXNext, board, activeWinner, isDraw]);

    useEffect(() => {
        if (activeWinner === 'X') setTicScore(s => ({ ...s, player: s.player + 1 }));
        if (activeWinner === 'O') setTicScore(s => ({ ...s, ai: s.ai + 1 }));
    }, [activeWinner]);

    const resetTicTacToe = () => { setBoard(Array(9).fill(null)); setIsXNext(true); };

    // === SNAKE GAME ===
    const GRID_SIZE = 12;
    const [snake, setSnake] = useState([{ x: 5, y: 5 }]);
    const [food, setFood] = useState({ x: 10, y: 10 });
    const [direction, setDirection] = useState('RIGHT');
    const [gameOver, setGameOver] = useState(false);
    const [snakeScore, setSnakeScore] = useState(0);
    const [snakeHighScore, setSnakeHighScore] = useState(0);
    const [isSnakeRunning, setIsSnakeRunning] = useState(false);
    const snakeSpeed = Math.max(80, 150 - snakeScore * 2);

    const resetSnake = () => {
        setSnake([{ x: 5, y: 5 }]); setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
        setDirection('RIGHT'); setGameOver(false); setSnakeScore(0); setIsSnakeRunning(true);
    };

    const moveSnake = useCallback(() => {
        if (gameOver || !isSnakeRunning) return;
        setSnake(prevSnake => {
            const head = { ...prevSnake[0] };
            switch (direction) { case 'UP': head.y -= 1; break; case 'DOWN': head.y += 1; break; case 'LEFT': head.x -= 1; break; case 'RIGHT': head.x += 1; break; default: break; }
            if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || prevSnake.some(s => s.x === head.x && s.y === head.y)) {
                setGameOver(true); setIsSnakeRunning(false);
                setSnakeHighScore(hs => Math.max(hs, snakeScore));
                return prevSnake;
            }
            const newSnake = [head, ...prevSnake];
            if (head.x === food.x && head.y === food.y) {
                setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
                setSnakeScore(s => s + 10);
            } else { newSnake.pop(); }
            return newSnake;
        });
    }, [direction, food, gameOver, isSnakeRunning, snakeScore]);

    useEffect(() => { if (activeApp === 'snake' && isSnakeRunning) { const interval = setInterval(moveSnake, snakeSpeed); return () => clearInterval(interval); } }, [activeApp, isSnakeRunning, moveSnake, snakeSpeed]);
    const handleSnakeDirection = (newDir) => { const opposites = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' }; if (opposites[newDir] !== direction) setDirection(newDir); };

    // === MEMORY MATCH GAME ===
    const emojis = ['🍎', '🍊', '🍋', '🍇', '🍓', '🫐', '🥝', '🍑'];
    const [memoryCards, setMemoryCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [memoryMoves, setMemoryMoves] = useState(0);

    const initMemory = () => {
        const shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
        setMemoryCards(shuffled.map((emoji, i) => ({ id: i, emoji })));
        setFlipped([]); setMatched([]); setMemoryMoves(0);
    };

    useEffect(() => { if (activeApp === 'memory' && memoryCards.length === 0) initMemory(); }, [activeApp]);

    const handleMemoryClick = (id) => {
        if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);
        if (newFlipped.length === 2) {
            setMemoryMoves(m => m + 1);
            const [first, second] = newFlipped;
            if (memoryCards[first].emoji === memoryCards[second].emoji) {
                setMatched(m => [...m, first, second]);
            }
            setTimeout(() => setFlipped([]), 800);
        }
    };

    // === 2048 GAME ===
    const [grid2048, setGrid2048] = useState(() => initGrid2048());
    const [score2048, setScore2048] = useState(0);

    function initGrid2048() {
        const grid = Array(4).fill(null).map(() => Array(4).fill(0));
        addRandomTile(grid); addRandomTile(grid);
        return grid;
    }

    function addRandomTile(grid) {
        const empty = [];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (grid[r][c] === 0) empty.push([r, c]);
        if (empty.length > 0) {
            const [r, c] = empty[Math.floor(Math.random() * empty.length)];
            grid[r][c] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    const slide = (row) => { let arr = row.filter(x => x); for (let i = 0; i < arr.length - 1; i++) { if (arr[i] === arr[i + 1]) { arr[i] *= 2; setScore2048(s => s + arr[i]); arr.splice(i + 1, 1); } } while (arr.length < 4) arr.push(0); return arr; };

    const move2048 = (dir) => {
        let newGrid = grid2048.map(r => [...r]);
        let moved = false;
        if (dir === 'left') { for (let r = 0; r < 4; r++) { const slid = slide(newGrid[r]); if (JSON.stringify(slid) !== JSON.stringify(newGrid[r])) moved = true; newGrid[r] = slid; } }
        if (dir === 'right') { for (let r = 0; r < 4; r++) { const slid = slide(newGrid[r].reverse()).reverse(); if (JSON.stringify(slid) !== JSON.stringify(newGrid[r])) moved = true; newGrid[r] = slid; } }
        if (dir === 'up') { for (let c = 0; c < 4; c++) { let col = [newGrid[0][c], newGrid[1][c], newGrid[2][c], newGrid[3][c]]; const slid = slide(col); if (JSON.stringify(slid) !== JSON.stringify(col)) moved = true; for (let r = 0; r < 4; r++) newGrid[r][c] = slid[r]; } }
        if (dir === 'down') { for (let c = 0; c < 4; c++) { let col = [newGrid[0][c], newGrid[1][c], newGrid[2][c], newGrid[3][c]].reverse(); const slid = slide(col).reverse(); if (JSON.stringify(slid) !== JSON.stringify([newGrid[0][c], newGrid[1][c], newGrid[2][c], newGrid[3][c]])) moved = true; for (let r = 0; r < 4; r++) newGrid[r][c] = slid[r]; } }
        if (moved) { addRandomTile(newGrid); setGrid2048(newGrid); }
    };

    const reset2048 = () => { setGrid2048(initGrid2048()); setScore2048(0); };

    const getTileColor = (val) => {
        const colors = { 0: 'bg-neutral-700', 2: 'bg-amber-100 text-black', 4: 'bg-amber-200 text-black', 8: 'bg-orange-300 text-white', 16: 'bg-orange-400 text-white', 32: 'bg-orange-500 text-white', 64: 'bg-red-500 text-white', 128: 'bg-yellow-400 text-white', 256: 'bg-yellow-500 text-white', 512: 'bg-yellow-600 text-white', 1024: 'bg-yellow-700 text-white', 2048: 'bg-yellow-800 text-white' };
        return colors[val] || 'bg-purple-600 text-white';
    };

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const scrollToSection = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); setActiveApp(null); };
    const openApp = (app) => { setActiveApp(app); if (app === 'snake') resetSnake(); if (app === 'memory') initMemory(); };
    const closeApp = () => { setActiveApp(null); setIsSnakeRunning(false); };

    // App Definitions
    const portfolioApps = [
        { name: 'About', icon: <FaUser size={28} />, bg: 'bg-white', iconColor: 'text-blue-600', action: () => scrollToSection('about') },
        { name: 'Skills', icon: <FaLaptopCode size={28} />, bg: 'bg-gradient-to-br from-yellow-400 to-orange-500', iconColor: 'text-white', action: () => scrollToSection('technologies') },
        { name: 'Projects', icon: <FaLayerGroup size={28} />, bg: 'bg-white', iconColor: 'text-blue-500', action: () => scrollToSection('projects') },
        { name: 'Tools', icon: <FaCode size={28} />, bg: 'bg-blue-600', iconColor: 'text-white', action: () => scrollToSection('technologies') },
        { name: 'GitHub', icon: <FaGithub size={28} />, bg: 'bg-white', iconColor: 'text-black', action: () => window.open('https://github.com/Ajaysingh76', '_blank') },
    ];
    const socialApps = [
        { name: 'Experience', icon: <FaBriefcase size={24} />, bg: 'bg-white', iconColor: 'text-amber-500', action: () => scrollToSection('experience') },
        { name: 'Play Store', icon: <FaGooglePlay size={24} />, bg: 'bg-white', iconColor: 'text-green-500', action: () => window.open('https://play.google.com', '_blank') },
        { name: 'LinkedIn', icon: <FaLinkedinIn size={24} />, bg: 'bg-blue-600', iconColor: 'text-white', action: () => window.open('https://linkedin.com', '_blank') },
        { name: 'X', icon: <FaXTwitter size={24} />, bg: 'bg-black', iconColor: 'text-white', action: () => window.open('https://x.com', '_blank') },
        { name: 'Nutraize', icon: <img src={nutraizeLogo} alt="Nutraize" className="w-full h-full object-cover rounded-xl" />, bg: 'bg-black', iconColor: '', action: () => window.open('https://nutraize.org', '_blank') },
    ];
    const moreApps = [
        { name: 'Telegram', icon: <FaTelegram size={24} />, bg: 'bg-sky-500', iconColor: 'text-white', action: () => window.open('https://telegram.org', '_blank') },
        { name: 'YouTube', icon: <FaYoutube size={24} />, bg: 'bg-white', iconColor: 'text-red-600', action: () => window.open('https://youtube.com', '_blank') },
        { name: 'Contact', icon: <FaEnvelope size={24} />, bg: 'bg-white', iconColor: 'text-blue-500', action: () => openApp('contact') },
        { name: 'TicTacToe', icon: <BsGrid3X3 size={24} />, bg: 'bg-gradient-to-br from-blue-500 to-purple-600', iconColor: 'text-white', action: () => openApp('tictactoe') },
        { name: 'Snake', icon: <GiSnake size={24} />, bg: 'bg-gradient-to-br from-green-500 to-emerald-600', iconColor: 'text-white', action: () => openApp('snake') },
    ];
    const gameApps = [
        { name: 'Memory', icon: <TbGridDots size={24} />, bg: 'bg-gradient-to-br from-pink-500 to-rose-600', iconColor: 'text-white', action: () => openApp('memory') },
        { name: '2048', icon: <span className="font-black text-sm">2048</span>, bg: 'bg-gradient-to-br from-amber-500 to-orange-600', iconColor: 'text-white', action: () => openApp('2048') },
        { name: 'Device', icon: deviceType === 'ios' ? <FaApple size={24} /> : <FaAndroid size={24} />, bg: 'bg-white', iconColor: deviceType === 'ios' ? 'text-black' : 'text-green-500', action: () => openApp('device') },
    ];
    const allApps = [...portfolioApps, ...socialApps, ...moreApps, ...gameApps];

    const frameClass = deviceType === 'ios' ? "border-neutral-900 bg-neutral-950 border-[14px] rounded-[3.5rem]" : "border-gray-800 bg-gray-900 border-[10px] rounded-[2rem]";

    return (
        <div className={`relative mx-auto ${frameClass} h-[750px] w-[370px] shadow-2xl overflow-hidden ring-1 ring-white/20 select-none transition-all duration-500`}>
            {deviceType === 'ios' ? (<div className="absolute top-2 left-1/2 transform -translate-x-1/2 h-[30px] w-[110px] bg-black rounded-full z-50" />) : (<div className="absolute top-3 left-1/2 transform -translate-x-1/2 h-[12px] w-[12px] bg-neutral-700 rounded-full z-50" />)}
            <div className="h-full w-full bg-[#050510] relative overflow-hidden flex flex-col">
                <div className="flex justify-between items-center px-6 pt-4 pb-2 text-white text-[11px] font-medium z-40">
                    <span>{currentTime}</span>
                    <div className="flex gap-1.5 items-center"><FaSignal size={12} /><FaWifi size={12} /><FaBatteryFull size={14} /></div>
                </div>

                <div className="flex-1 relative overflow-y-auto overflow-x-hidden">
                    {/* HOME */}
                    {activeApp === null && (
                        <div className="h-full w-full flex flex-col p-4">
                            <StarField />
                            <div className="relative z-10 grid grid-cols-5 gap-y-5 gap-x-1 mt-4">
                                {allApps.map((app, i) => (
                                    <button key={i} onClick={app.action} className="flex flex-col items-center gap-1 active:scale-90 transition-transform">
                                        <div className={`w-[52px] h-[52px] ${app.bg} rounded-xl flex items-center justify-center shadow-lg ${app.iconColor}`}>{app.icon}</div>
                                        <span className="text-[9px] text-white font-medium opacity-90">{app.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* TIC TAC TOE */}
                    {activeApp === 'tictactoe' && (
                        <div className="h-full w-full bg-gradient-to-b from-neutral-900 to-neutral-950 flex flex-col p-4">
                            <div className="flex items-center mb-4"><button onClick={closeApp} className="text-blue-500 text-sm flex items-center gap-1"><FaChevronLeft /> Back</button><span className="ml-auto font-bold text-white">Tic Tac Toe</span></div>
                            <div className="text-center text-neutral-400 text-xs mb-2">You: {ticScore.player} | AI: {ticScore.ai}</div>
                            <div className="flex-1 flex flex-col items-center justify-center">
                                <div className="mb-4 text-white text-lg font-bold">{activeWinner ? (activeWinner === 'X' ? '🎉 You Win!' : '🤖 AI Wins!') : isDraw ? "It's a Draw!" : (isXNext ? 'Your Turn (X)' : 'AI Thinking...')}</div>
                                <div className="grid grid-cols-3 gap-2 bg-neutral-800/50 p-3 rounded-2xl backdrop-blur">
                                    {board.map((sq, i) => (
                                        <button key={i} onClick={() => handleTicClick(i)} disabled={sq || !isXNext}
                                            className={`w-16 h-16 rounded-xl text-3xl font-bold flex items-center justify-center transition-all ${winningLine.includes(i) ? 'bg-green-600 scale-110' : sq ? 'bg-neutral-700' : 'bg-neutral-800 hover:bg-neutral-700'}`}>
                                            <span className={sq === 'X' ? 'text-blue-400' : 'text-red-400'}>{sq}</span>
                                        </button>
                                    ))}
                                </div>
                                <button onClick={resetTicTacToe} className="mt-6 bg-blue-600 px-6 py-2 rounded-full text-white text-sm font-bold">New Game</button>
                            </div>
                        </div>
                    )}

                    {/* SNAKE */}
                    {activeApp === 'snake' && (
                        <div className="h-full w-full bg-gradient-to-b from-green-900/50 to-neutral-950 flex flex-col p-4">
                            <div className="flex items-center mb-2"><button onClick={closeApp} className="text-blue-500 text-sm flex items-center gap-1"><FaChevronLeft /> Back</button><span className="ml-auto font-bold text-white">Snake 🐍</span></div>
                            <div className="text-center text-neutral-400 text-xs mb-2">Score: {snakeScore} | Best: {snakeHighScore}</div>
                            <div className="flex-1 flex flex-col items-center justify-center">
                                <div className="grid bg-neutral-800/80 rounded-xl overflow-hidden border border-neutral-700 backdrop-blur" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, width: '216px', height: '216px' }}>
                                    {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                                        const x = i % GRID_SIZE, y = Math.floor(i / GRID_SIZE);
                                        const isSnakePart = snake.some(s => s.x === x && s.y === y);
                                        const isHead = snake[0]?.x === x && snake[0]?.y === y;
                                        const isFood = food.x === x && food.y === y;
                                        return <div key={i} className={`w-[18px] h-[18px] ${isHead ? 'bg-green-400 rounded-sm' : isSnakePart ? 'bg-green-500' : isFood ? 'bg-red-500 rounded-full animate-pulse' : 'bg-neutral-900/50'}`} />;
                                    })}
                                </div>
                                {gameOver && <p className="text-red-400 mt-3 font-bold text-lg">Game Over!</p>}
                                <div className="mt-4 grid grid-cols-3 gap-2">
                                    <div /><button onClick={() => handleSnakeDirection('UP')} className="bg-neutral-700 p-3 rounded-xl text-white active:bg-neutral-600">↑</button><div />
                                    <button onClick={() => handleSnakeDirection('LEFT')} className="bg-neutral-700 p-3 rounded-xl text-white active:bg-neutral-600">←</button>
                                    <button onClick={resetSnake} className="bg-green-600 p-3 rounded-xl text-white font-bold active:bg-green-500">▶</button>
                                    <button onClick={() => handleSnakeDirection('RIGHT')} className="bg-neutral-700 p-3 rounded-xl text-white active:bg-neutral-600">→</button>
                                    <div /><button onClick={() => handleSnakeDirection('DOWN')} className="bg-neutral-700 p-3 rounded-xl text-white active:bg-neutral-600">↓</button><div />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* MEMORY MATCH */}
                    {activeApp === 'memory' && (
                        <div className="h-full w-full bg-gradient-to-b from-pink-900/30 to-neutral-950 flex flex-col p-4">
                            <div className="flex items-center mb-2"><button onClick={closeApp} className="text-blue-500 text-sm flex items-center gap-1"><FaChevronLeft /> Back</button><span className="ml-auto font-bold text-white">Memory Match</span></div>
                            <div className="text-center text-neutral-400 text-xs mb-3">Moves: {memoryMoves} {matched.length === 16 && '🎉 You Win!'}</div>
                            <div className="flex-1 flex flex-col items-center justify-center">
                                <div className="grid grid-cols-4 gap-2">
                                    {memoryCards.map((card) => (
                                        <button key={card.id} onClick={() => handleMemoryClick(card.id)}
                                            className={`w-14 h-14 rounded-xl text-2xl flex items-center justify-center transition-all duration-300 ${flipped.includes(card.id) || matched.includes(card.id) ? 'bg-white rotate-0' : 'bg-gradient-to-br from-pink-500 to-purple-600 rotate-y-180'}`}>
                                            {(flipped.includes(card.id) || matched.includes(card.id)) ? card.emoji : '❓'}
                                        </button>
                                    ))}
                                </div>
                                <button onClick={initMemory} className="mt-6 bg-pink-600 px-6 py-2 rounded-full text-white text-sm font-bold">New Game</button>
                            </div>
                        </div>
                    )}

                    {/* 2048 */}
                    {activeApp === '2048' && (
                        <div className="h-full w-full bg-gradient-to-b from-amber-900/30 to-neutral-950 flex flex-col p-4">
                            <div className="flex items-center mb-2"><button onClick={closeApp} className="text-blue-500 text-sm flex items-center gap-1"><FaChevronLeft /> Back</button><span className="ml-auto font-bold text-white">2048</span></div>
                            <div className="text-center text-amber-400 text-sm font-bold mb-3">Score: {score2048}</div>
                            <div className="flex-1 flex flex-col items-center justify-center">
                                <div className="grid grid-cols-4 gap-1 bg-neutral-800 p-2 rounded-xl">
                                    {grid2048.flat().map((val, i) => (
                                        <div key={i} className={`w-14 h-14 rounded-lg flex items-center justify-center font-bold text-lg ${getTileColor(val)}`}>
                                            {val > 0 ? val : ''}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 grid grid-cols-3 gap-2">
                                    <div /><button onClick={() => move2048('up')} className="bg-amber-600 p-3 rounded-xl text-white active:bg-amber-500">↑</button><div />
                                    <button onClick={() => move2048('left')} className="bg-amber-600 p-3 rounded-xl text-white active:bg-amber-500">←</button>
                                    <button onClick={reset2048} className="bg-neutral-700 p-3 rounded-xl text-white text-xs font-bold">Reset</button>
                                    <button onClick={() => move2048('right')} className="bg-amber-600 p-3 rounded-xl text-white active:bg-amber-500">→</button>
                                    <div /><button onClick={() => move2048('down')} className="bg-amber-600 p-3 rounded-xl text-white active:bg-amber-500">↓</button><div />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* DEVICE SWITCHER */}
                    {activeApp === 'device' && (
                        <div className="h-full w-full bg-neutral-900 flex flex-col p-6">
                            <button onClick={closeApp} className="text-blue-500 text-sm flex items-center gap-1 mb-6"><FaChevronLeft /> Back</button>
                            <h2 className="text-white text-2xl font-bold mb-6">Select Device</h2>
                            <div className="flex flex-col gap-4">
                                <button onClick={() => { setDeviceType('ios'); closeApp(); }} className={`flex items-center gap-4 p-4 rounded-2xl border-2 ${deviceType === 'ios' ? 'border-blue-500 bg-blue-500/10' : 'border-neutral-700 bg-neutral-800'}`}>
                                    <FaApple className="text-3xl text-white" /><div className="text-left"><p className="text-white font-bold">iPhone</p><p className="text-neutral-400 text-sm">iOS with Dynamic Island</p></div>
                                </button>
                                <button onClick={() => { setDeviceType('android'); closeApp(); }} className={`flex items-center gap-4 p-4 rounded-2xl border-2 ${deviceType === 'android' ? 'border-green-500 bg-green-500/10' : 'border-neutral-700 bg-neutral-800'}`}>
                                    <FaAndroid className="text-3xl text-green-500" /><div className="text-left"><p className="text-white font-bold">Android</p><p className="text-neutral-400 text-sm">Material Design</p></div>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* CONTACT */}
                    {activeApp === 'contact' && (
                        <div className="h-full w-full bg-neutral-800 flex flex-col p-6 justify-center text-center">
                            <button onClick={closeApp} className="absolute top-4 left-4 text-blue-400 flex items-center gap-1"><FaChevronLeft /> Back</button>
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg"><FaEnvelope /></div>
                            <h2 className="text-white text-xl font-bold mb-2">Contact Me</h2>
                            <p className="text-neutral-400 text-sm mb-6">{CONTACT.email}</p>
                            <a href={`mailto:${CONTACT.email}`} className="bg-white text-black py-2 rounded-lg font-medium text-sm">Send Email</a>
                        </div>
                    )}
                </div>

                <div className="h-6 w-full flex justify-center items-center z-50 pb-1">
                    <button onClick={closeApp} className={deviceType === 'ios' ? 'w-32 h-1.5 bg-white/40 rounded-full' : 'w-8 h-8 border-2 border-white/30 rounded-full'} />
                </div>
            </div>
        </div>
    );
};

export default PhoneNavigation;
