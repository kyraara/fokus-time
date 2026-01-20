import { useState, useEffect, useRef } from 'react';
import soundManager from '../utils/sounds';

const useTypingEffect = (text, speed = 50, enabled = true) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const indexRef = useRef(0);

    useEffect(() => {
        if (!enabled) {
            setDisplayedText(text);
            return;
        }

        setDisplayedText('');
        indexRef.current = 0;
        setIsTyping(true);

        const interval = setInterval(() => {
            if (indexRef.current < text.length) {
                setDisplayedText(text.slice(0, indexRef.current + 1));
                soundManager.keystroke();
                indexRef.current++;
            } else {
                setIsTyping(false);
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed, enabled]);

    return { displayedText, isTyping };
};

export default useTypingEffect;
