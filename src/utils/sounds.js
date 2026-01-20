class SoundManager {
    constructor() {
        this.audioContext = null;
        this.enabled = true;
    }

    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    beep(frequency = 440, duration = 0.1, type = 'sine', volume = 0.3) {
        if (!this.enabled) return;
        this.init();

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;
        gainNode.gain.value = volume;

        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    keystroke() {
        this.beep(800, 0.02, 'square', 0.1);
    }

    click() {
        this.beep(600, 0.05, 'sine', 0.2);
    }

    success() {
        this.beep(523, 0.1, 'sine', 0.3);
        setTimeout(() => this.beep(659, 0.1, 'sine', 0.3), 100);
        setTimeout(() => this.beep(784, 0.15, 'sine', 0.3), 200);
    }

    complete() {
        this.beep(784, 0.15, 'sine', 0.4);
        setTimeout(() => this.beep(988, 0.15, 'sine', 0.4), 150);
        setTimeout(() => this.beep(1175, 0.2, 'sine', 0.4), 300);
        setTimeout(() => this.beep(1319, 0.3, 'sine', 0.4), 450);
    }

    alarm() {
        if (!this.enabled) return;

        const playRing = (delay) => {
            setTimeout(() => {
                this.beep(880, 0.15, 'sine', 0.5);
                setTimeout(() => this.beep(880, 0.15, 'sine', 0.5), 200);
                setTimeout(() => this.beep(880, 0.15, 'sine', 0.5), 400);
                setTimeout(() => this.beep(1109, 0.3, 'sine', 0.5), 600);
            }, delay);
        };

        playRing(0);
        playRing(1000);
        playRing(2000);
    }

    error() {
        this.beep(400, 0.1, 'sawtooth', 0.2);
        setTimeout(() => this.beep(300, 0.15, 'sawtooth', 0.2), 100);
    }

    tick() {
        this.beep(1000, 0.01, 'sine', 0.05);
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

const soundManager = new SoundManager();

export default soundManager;
