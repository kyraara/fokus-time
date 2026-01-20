import { useState, useEffect } from 'react';

const StreakGraph = ({ isDark }) => {
    const [streakData, setStreakData] = useState(() => {
        const saved = localStorage.getItem('podo-streak');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            days: [0, 0, 0, 0, 0, 0, 0],
            lastDate: null,
            currentStreak: 0,
        };
    });

    useEffect(() => {
        const today = new Date().toDateString();

        if (streakData.lastDate !== today) {
            const totalFocus = parseInt(localStorage.getItem('totalFocusTime') || '0', 10);

            if (totalFocus > 0 && streakData.lastDate) {
                const newDays = [...streakData.days.slice(1), Math.min(totalFocus, 100)];
                const newStreak = streakData.currentStreak + 1;

                const newData = {
                    days: newDays,
                    lastDate: today,
                    currentStreak: newStreak,
                };
                setStreakData(newData);
                localStorage.setItem('podo-streak', JSON.stringify(newData));
            }
        }
    }, []);

    const addFocusDemo = () => {
        const newDays = [...streakData.days];
        newDays[6] = Math.min((newDays[6] || 0) + 25, 100);

        const newData = {
            ...streakData,
            days: newDays,
            lastDate: new Date().toDateString(),
            currentStreak: Math.max(streakData.currentStreak, 1),
        };
        setStreakData(newData);
        localStorage.setItem('podo-streak', JSON.stringify(newData));
    };

    const getSquareColor = (value) => {
        if (!isDark) {
            if (value === 0) return 'bg-gray-200';
            if (value < 30) return 'bg-green-200';
            if (value < 60) return 'bg-green-300';
            if (value < 90) return 'bg-green-400';
            return 'bg-green-500';
        } else {
            if (value === 0) return 'bg-[#161b22]';
            if (value < 30) return 'bg-[#0e4429]';
            if (value < 60) return 'bg-[#006d32]';
            if (value < 90) return 'bg-[#26a641]';
            return 'bg-[#39d353]';
        }
    };

    const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    if (!isDark) {
        return (
            <div className="mt-4 p-3 bg-pastel-green/20 rounded-lg border border-card-border">
                <div className="flex items-center justify-center gap-2 handwritten text-xl">
                    <span>🔥</span>
                    <span>{streakData.currentStreak} day streak!</span>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-4 p-3 bg-[#0d1117] rounded-lg border border-dark-border">
            <div className="flex items-center justify-between mb-2">
                <span className="font-code text-xs text-dark-text-dim">$ git log --oneline</span>
                <span className="font-code text-xs text-terminal-green">
                    🔥 {streakData.currentStreak} day streak
                </span>
            </div>

            <div className="flex gap-1 justify-center mb-2">
                {streakData.days.map((value, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <div
                            className={`w-4 h-4 rounded-sm ${getSquareColor(value)} transition-all hover:scale-125 hover:ring-2 hover:ring-terminal-green cursor-pointer`}
                            title={`${dayLabels[i]}: ${value} min`}
                            onClick={i === 6 ? addFocusDemo : undefined}
                        />
                        <span className="font-code text-[8px] text-dark-text-dim">{dayLabels[i][0]}</span>
                    </div>
                ))}
            </div>

            <div className="flex justify-center gap-2 text-[10px] font-code text-dark-text-dim">
                <span>Less</span>
                <div className="flex gap-0.5">
                    <div className="w-2 h-2 rounded-sm bg-[#161b22]" />
                    <div className="w-2 h-2 rounded-sm bg-[#0e4429]" />
                    <div className="w-2 h-2 rounded-sm bg-[#006d32]" />
                    <div className="w-2 h-2 rounded-sm bg-[#26a641]" />
                    <div className="w-2 h-2 rounded-sm bg-[#39d353]" />
                </div>
                <span>More</span>
            </div>
        </div>
    );
};

export default StreakGraph;
