import { useState, useEffect } from 'react';

const sendNotification = (type, message) => {
    if (window.addPodoNotification) {
        window.addPodoNotification(type, message);
    }
};

const DistractionsNote = ({ isDark }) => {
    const [distractions, setDistractions] = useState(() => {
        const saved = localStorage.getItem('pomodoro-distractions');
        return saved ? JSON.parse(saved) : [];
    });
    const [newDistraction, setNewDistraction] = useState('');

    useEffect(() => {
        localStorage.setItem('pomodoro-distractions', JSON.stringify(distractions));
    }, [distractions]);

    const addDistraction = () => {
        if (newDistraction.trim()) {
            setDistractions([...distractions, { id: Date.now(), text: newDistraction.trim() }]);
            sendNotification('warning', `! Distraction: "${newDistraction.trim()}"`);
            setNewDistraction('');
        }
    };

    const deleteDistraction = (id) => {
        setDistractions(distractions.filter((d) => d.id !== id));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') addDistraction();
    };

    return (
        <div className="sticky-note p-4 pt-6">
            <h2 className={`text-xl mb-3 ${isDark ? 'font-code text-ink' : 'handwritten text-2xl text-ink font-semibold'}`}>
                {isDark ? '// Distractions' : '📌 Distractions'}
            </h2>

            <div className="border-b border-dashed border-ink/30 mb-3" />

            <div className="flex gap-2 mb-3">
                <input
                    type="text"
                    value={newDistraction}
                    onChange={(e) => setNewDistraction(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="What distracted you?"
                    className="sticky-input flex-1"
                />
                <button
                    onClick={addDistraction}
                    className="w-8 h-8 rounded-full bg-ink/80 text-white flex items-center justify-center text-lg hover:bg-ink transition-transform hover:scale-110"
                >
                    +
                </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
                {distractions.length === 0 ? (
                    <p className={`text-center py-3 ${isDark ? 'font-code text-sm text-ink/50' : 'handwritten text-lg text-ink/50'}`}>
                        {isDark ? '// Stay focused!' : 'Stay focused! 🎯'}
                    </p>
                ) : (
                    distractions.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between py-1.5 border-b border-dashed border-ink/20 group"
                        >
                            <span className={`flex-1 ${isDark ? 'font-code text-sm' : 'handwritten text-lg'} text-ink`}>
                                {isDark ? `- ${item.text}` : `• ${item.text}`}
                            </span>
                            <button
                                onClick={() => deleteDistraction(item.id)}
                                className="delete-btn opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                            >
                                ×
                            </button>
                        </div>
                    ))
                )}
            </div>

            {distractions.length > 0 && (
                <div className={`mt-3 pt-2 border-t border-dashed border-ink/20 text-center text-xs ${isDark ? 'font-code' : ''} text-ink/50`}>
                    {distractions.length} logged
                </div>
            )}
        </div>
    );
};

export default DistractionsNote;
