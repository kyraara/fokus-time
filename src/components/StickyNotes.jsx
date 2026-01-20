const StickyNotes = () => {
    const notes = [
        {
            id: 1,
            text: "Stay focused! 🎯",
            variant: '',
            rotate: '-3deg',
        },
        {
            id: 2,
            text: "Take breaks! ☕",
            variant: 'alt',
            rotate: '2deg',
        },
        {
            id: 3,
            text: "You're doing great! ⭐",
            variant: 'blue',
            rotate: '-1deg',
        },
        {
            id: 4,
            text: "One task at a time 🍅",
            variant: '',
            rotate: '1deg',
        },
    ];

    return (
        <div className="space-y-4">
            <h2 className="handwritten text-3xl text-ink mb-4 text-center">
                📌 Quick Notes
            </h2>

            <div className="flex flex-col gap-4">
                {notes.map((note) => (
                    <div
                        key={note.id}
                        className={`sticky-note ${note.variant}`}
                        style={{ transform: `rotate(${note.rotate})` }}
                    >
                        <p className="handwritten text-xl text-ink leading-relaxed">
                            {note.text}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-6 p-4 bg-pastel-orange/30 rounded-lg border border-ink/10">
                <p className="text-xs text-ink-light text-center italic">
                    "The Pomodoro Technique: Work smarter, not harder."
                </p>
            </div>
        </div>
    );
};

export default StickyNotes;
