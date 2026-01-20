import { useState, useEffect } from 'react';
import DistractionsNote from '../components/DistractionsNote';
import PomodoroCard from '../components/PomodoroCard';
import TodoList from '../components/TodoList';
import GitNotifications from '../components/GitNotifications';

const Home = () => {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('podo-dark-mode');
        return saved === 'true';
    });

    useEffect(() => {
        if (isDark) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
        localStorage.setItem('podo-dark-mode', isDark.toString());
    }, [isDark]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target.tagName === 'INPUT') return;
            if (e.code === 'KeyD' && !e.ctrlKey && !e.metaKey) {
                setIsDark((prev) => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="min-h-screen py-6 px-4 md:py-10">
            <button
                onClick={() => setIsDark(!isDark)}
                className="theme-toggle"
                title="Press D to toggle"
            >
                {isDark ? '☀️' : '🌙'}
            </button>

            <GitNotifications isDark={isDark} />

            <main className="max-w-6xl mx-auto">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-3 order-3 lg:order-1">
                        <DistractionsNote isDark={isDark} />
                    </div>

                    <div className="lg:col-span-6 order-1 lg:order-2">
                        <PomodoroCard isDark={isDark} />
                    </div>

                    <div className="lg:col-span-3 order-2 lg:order-3">
                        <TodoList isDark={isDark} />
                    </div>
                </div>
            </main>

            <footer className={`text-center mt-10 text-xs ${isDark ? 'font-code text-dark-text-dim' : 'text-ink-light'}`}>
                {isDark ? (
                    <>
                        <p className="handwritten text-lg">&gt;Made with kyra &amp; Nero</p>
                    </>
                ) : (
                    <p className="handwritten text-lg">Made with kyra &amp; Nero</p>
                )}
            </footer>
        </div>
    );
};

export default Home;
