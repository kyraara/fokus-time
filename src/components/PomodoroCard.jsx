import { useState, useEffect, useCallback } from 'react';
import Timer from './Timer';
import StreakGraph from './StreakGraph';
import useTypingEffect from '../hooks/useTypingEffect';
import soundManager from '../utils/sounds';

const ASCII_TOMATO = {
    focus: `  🍅\n /|\\\n"Code!"`,
    rest: `  🍅\n \\o/\n"Break~"`,
    done: `  🎉\n \\🍅/\n"Done!"`,
};

const CONSOLE_MESSAGES = {
    start: '> npm run focus --time=',
    pause: '// Paused...',
    reset: '> git reset --hard',
    rest: '> brew coffee',
    complete: '✔ Session complete!',
    ready: '> Ready to start...',
};

const sendNotification = (type, message) => {
    if (window.addPodoNotification) {
        window.addPodoNotification(type, message);
    }
};

const PomodoroCard = ({ isDark }) => {
    const [focusDuration, setFocusDuration] = useState(25);
    const [restDuration, setRestDuration] = useState(5);
    const [timeLeft, setTimeLeft] = useState(focusDuration * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState('focus');
    const [consoleMsg, setConsoleMsg] = useState(CONSOLE_MESSAGES.ready);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [totalFocusTime, setTotalFocusTime] = useState(() => {
        const saved = localStorage.getItem('totalFocusTime');
        return saved ? parseInt(saved, 10) : 0;
    });

    const { displayedText, isTyping } = useTypingEffect(consoleMsg, 30, isDark);

    const totalTime = mode === 'focus' ? focusDuration * 60 : restDuration * 60;
    const progress = ((totalTime - timeLeft) / totalTime) * 100;

    useEffect(() => {
        if (!isRunning) {
            setTimeLeft(mode === 'focus' ? focusDuration * 60 : restDuration * 60);
        }
    }, [focusDuration, restDuration, mode, isRunning]);

    useEffect(() => {
        localStorage.setItem('totalFocusTime', totalFocusTime.toString());
    }, [totalFocusTime]);

    useEffect(() => {
        let interval = null;
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((time) => {
                    if (isDark && soundEnabled && time % 60 === 0 && time > 0) {
                        soundManager.tick();
                    }

                    if (time <= 1) {
                        setIsRunning(false);
                        setConsoleMsg(CONSOLE_MESSAGES.complete);
                        if (mode === 'focus') {
                            setTotalFocusTime((prev) => prev + focusDuration);
                            sendNotification('success', `+${focusDuration}min focus completed!`);
                        }
                        if (soundEnabled) soundManager.alarm();
                        return 0;
                    }
                    return time - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning, timeLeft, mode, focusDuration, isDark, soundEnabled]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target.tagName === 'INPUT') return;
            if (e.code === 'Space') {
                e.preventDefault();
                isRunning ? handlePause() : handleStart();
            } else if (e.code === 'KeyR') {
                handleReset();
            } else if (e.code === 'KeyM') {
                setSoundEnabled(prev => {
                    const newState = !prev;
                    soundManager.enabled = newState;
                    return newState;
                });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isRunning]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const handleStart = useCallback(() => {
        setIsRunning(true);
        setConsoleMsg(`${CONSOLE_MESSAGES.start}${focusDuration}min`);
        sendNotification('info', 'Timer started');
        if (soundEnabled) soundManager.click();
    }, [focusDuration, soundEnabled]);

    const handlePause = useCallback(() => {
        setIsRunning(false);
        setConsoleMsg(CONSOLE_MESSAGES.pause);
        if (soundEnabled) soundManager.click();
    }, [soundEnabled]);

    const handleReset = useCallback(() => {
        setIsRunning(false);
        setTimeLeft(mode === 'focus' ? focusDuration * 60 : restDuration * 60);
        setConsoleMsg(CONSOLE_MESSAGES.reset);
        if (soundEnabled) soundManager.error();
    }, [mode, focusDuration, restDuration, soundEnabled]);

    const handleRest = useCallback(() => {
        setIsRunning(false);
        setMode('rest');
        setTimeLeft(restDuration * 60);
        setConsoleMsg(CONSOLE_MESSAGES.rest);
        if (soundEnabled) soundManager.success();
    }, [restDuration, soundEnabled]);

    const toggleSound = () => {
        setSoundEnabled(prev => {
            const newState = !prev;
            soundManager.enabled = newState;
            if (newState) soundManager.click();
            return newState;
        });
    };

    const getAsciiState = () => {
        if (timeLeft === 0) return 'done';
        return mode === 'rest' ? 'rest' : 'focus';
    };

    return (
        <div className="paper-card p-6 md:p-8">
            {isDark && (
                <button
                    onClick={toggleSound}
                    className="absolute top-3 right-3 text-lg opacity-50 hover:opacity-100 transition-opacity"
                    title="Toggle sound (M)"
                >
                    {soundEnabled ? '🔊' : '🔇'}
                </button>
            )}

            {isDark && (
                <pre className="ascii-art text-center mb-3 text-xs">{ASCII_TOMATO[getAsciiState()]}</pre>
            )}

            <h1 className={`text-3xl md:text-4xl text-center mb-5 ${isDark ? 'font-code text-terminal-green' : 'handwritten text-ink'}`}>
                {isDark ? '> Coding Time' : 'Focus Time'}
            </h1>

            <div className="flex justify-center gap-8 mb-5">
                <div className="text-center">
                    <label className={`block text-xs mb-1 ${isDark ? 'font-code text-dark-text-dim' : 'text-ink-light'}`}>
                        Focus (min)
                    </label>
                    <input
                        type="number"
                        value={focusDuration}
                        onChange={(e) => setFocusDuration(Math.max(1, parseInt(e.target.value) || 1))}
                        disabled={isRunning}
                        className="paper-input number-input"
                        min="1" max="99"
                    />
                </div>
                <div className="text-center">
                    <label className={`block text-xs mb-1 ${isDark ? 'font-code text-dark-text-dim' : 'text-ink-light'}`}>
                        Rest (min)
                    </label>
                    <input
                        type="number"
                        value={restDuration}
                        onChange={(e) => setRestDuration(Math.max(1, parseInt(e.target.value) || 1))}
                        disabled={isRunning}
                        className="paper-input number-input"
                        min="1" max="99"
                    />
                </div>
            </div>

            <div className={`flex justify-center mb-5 ${isRunning ? 'timer-running' : ''}`}>
                <Timer minutes={minutes} seconds={seconds} />
            </div>

            {isDark && (
                <div className="progress-bar-container mb-4">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                    <span className="progress-bar-text">{Math.round(progress)}%</span>
                </div>
            )}

            {isDark && (
                <div className="console-log mb-4 text-center font-code">
                    <span className="comment">{displayedText}</span>
                    {isTyping && <span className="terminal-cursor">▌</span>}
                </div>
            )}

            <div className="space-y-3">
                <button
                    className="btn btn-primary w-full"
                    onClick={isRunning ? handlePause : handleStart}
                >
                    {isRunning ? '⏸ Pause' : (isDark ? '▶ RUN START' : '▶ Start Work')}
                </button>

                <div className="flex gap-3">
                    <button className="btn btn-secondary flex-1" onClick={handleRest}>
                        ☕ {isDark ? 'BREAK' : 'Rest'}
                    </button>
                    <button className="btn btn-secondary flex-1" onClick={handleReset}>
                        ↻ {isDark ? 'RESET' : 'Reset'}
                    </button>
                </div>
            </div>

            {isDark && (
                <div className="text-center mt-4 text-xs font-code text-dark-text-dim">
                    <span className="kbd">Space</span> Start/Pause
                    <span className="mx-2">•</span>
                    <span className="kbd">R</span> Reset
                    <span className="mx-2">•</span>
                    <span className="kbd">M</span> Sound
                </div>
            )}

            <div className={`text-center mt-5 pt-4 border-t border-dashed ${isDark ? 'border-dark-border' : 'border-card-border'}`}>
                <p className={`text-sm ${isDark ? 'font-code text-dark-text-dim' : 'text-ink-light'}`}>
                    Total Focus: <span className={isDark ? 'text-terminal-green' : 'text-ink font-semibold'}>{totalFocusTime} min</span>
                </p>
            </div>

            <StreakGraph isDark={isDark} />
        </div>
    );
};

export default PomodoroCard;
