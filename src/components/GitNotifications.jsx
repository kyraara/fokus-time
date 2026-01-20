import { useState, useEffect, useRef } from 'react';

const GitNotifications = ({ isDark }) => {
    const [notifications, setNotifications] = useState([]);
    const notifIdRef = useRef(0);

    useEffect(() => {
        const handleNotification = (e) => {
            const { type, message } = e.detail;
            addNotification(type, message);
        };

        window.addEventListener('podo-notification', handleNotification);
        return () => window.removeEventListener('podo-notification', handleNotification);
    }, []);

    const addNotification = (type, message) => {
        const id = notifIdRef.current++;
        const newNotif = { id, type, message, timestamp: Date.now() };

        setNotifications((prev) => [...prev.slice(-4), newNotif]);

        setTimeout(() => {
            setNotifications((prev) => prev.filter((n) => n.id !== id));
        }, 5000);
    };

    useEffect(() => {
        window.addPodoNotification = addNotification;
        return () => {
            delete window.addPodoNotification;
        };
    }, []);

    if (!isDark || notifications.length === 0) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-xs">
            {notifications.map((notif) => (
                <div
                    key={notif.id}
                    className={`
            font-code text-xs p-3 rounded-lg shadow-lg
            transform transition-all duration-300 ease-out
            animate-slide-in
            ${notif.type === 'success'
                            ? 'bg-[#1a3a1a] border border-[#26a641] text-[#26a641]'
                            : notif.type === 'warning'
                                ? 'bg-[#3a2a1a] border border-[#d29922] text-[#d29922]'
                                : notif.type === 'error'
                                    ? 'bg-[#3a1a1a] border border-[#f85149] text-[#f85149]'
                                    : 'bg-[#1a2a3a] border border-[#58a6ff] text-[#58a6ff]'
                        }
          `}
                >
                    <div className="flex items-start gap-2">
                        <span>
                            {notif.type === 'success' ? '+' :
                                notif.type === 'error' ? '-' :
                                    notif.type === 'warning' ? '!' : '>'}
                        </span>
                        <span>{notif.message}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default GitNotifications;
