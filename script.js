class BlinkReminder {
    constructor() {
        this.intervalId = null;
        this.countdownId = null;
        this.isRunning = false;
        this.intervalMinutes = 15;
        this.nextReminderTime = null;
        
        this.initializeElements();
        this.attachEventListeners();
        this.initializeSpeech();
    }

    initializeElements() {
        this.toggleBtn = document.getElementById('toggleBtn');
        this.intervalInput = document.getElementById('interval');
        this.statusDiv = document.getElementById('status');
        this.statusText = this.statusDiv.querySelector('.status-text');
        this.timerDiv = document.getElementById('timer');
        this.countdownSpan = document.getElementById('countdown');
    }

    attachEventListeners() {
        this.toggleBtn.addEventListener('click', () => this.toggleReminder());
        this.intervalInput.addEventListener('change', (e) => {
            this.intervalMinutes = parseInt(e.target.value) || 15;
            if (this.isRunning) {
                this.stopReminder();
                this.startReminder();
            }
        });
    }

    initializeSpeech() {
        // Check if speech synthesis is available
        if (!('speechSynthesis' in window)) {
            alert('Sorry, your browser does not support text-to-speech functionality.');
        }
    }

    speak(text) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Configure speech parameters
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        utterance.lang = 'en-US';

        // Try to use a pleasant voice if available
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.lang.startsWith('en') && 
            (voice.name.includes('Google') || voice.name.includes('Microsoft'))
        );
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        window.speechSynthesis.speak(utterance);
    }

    toggleReminder() {
        if (this.isRunning) {
            this.stopReminder();
        } else {
            this.startReminder();
        }
    }

    startReminder() {
        this.isRunning = true;
        this.intervalMinutes = parseInt(this.intervalInput.value) || 15;
        
        // Update UI
        this.updateButtonState(true);
        this.updateStatus('Active', true);
        this.timerDiv.classList.remove('hidden');
        this.intervalInput.disabled = true;

        // Show initial notification
        this.showNotification('Blink reminder started!');
        
        // Set up the reminder interval
        this.setNextReminderTime();
        this.startCountdown();
        this.intervalId = setInterval(() => {
            this.triggerReminder();
        }, this.intervalMinutes * 60 * 1000);
    }

    stopReminder() {
        this.isRunning = false;
        
        // Clear intervals
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        if (this.countdownId) {
            clearInterval(this.countdownId);
            this.countdownId = null;
        }

        // Update UI
        this.updateButtonState(false);
        this.updateStatus('Stopped', false);
        this.timerDiv.classList.add('hidden');
        this.intervalInput.disabled = false;
        
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
    }

    triggerReminder() {
        // Speak the reminder
        this.speak('Reminder to blink');
        
        // Show visual notification
        this.showNotification('👁️ Blink Reminder!');
        
        // Flash the page briefly
        this.flashScreen();
        
        // Reset countdown
        this.setNextReminderTime();
    }

    setNextReminderTime() {
        this.nextReminderTime = Date.now() + (this.intervalMinutes * 60 * 1000);
    }

    startCountdown() {
        if (this.countdownId) {
            clearInterval(this.countdownId);
        }

        this.updateCountdown();
        this.countdownId = setInterval(() => {
            this.updateCountdown();
        }, 1000);
    }

    updateCountdown() {
        if (!this.nextReminderTime) return;

        const remaining = Math.max(0, this.nextReminderTime - Date.now());
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        this.countdownSpan.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        if (remaining === 0) {
            this.setNextReminderTime();
        }
    }

    updateButtonState(isActive) {
        if (isActive) {
            this.toggleBtn.classList.remove('btn-start');
            this.toggleBtn.classList.add('btn-stop');
            this.toggleBtn.querySelector('.btn-icon').textContent = '⏸';
            this.toggleBtn.querySelector('.btn-text').textContent = 'Stop Reminders';
        } else {
            this.toggleBtn.classList.remove('btn-stop');
            this.toggleBtn.classList.add('btn-start');
            this.toggleBtn.querySelector('.btn-icon').textContent = '▶';
            this.toggleBtn.querySelector('.btn-text').textContent = 'Start Reminders';
        }
    }

    updateStatus(text, isActive) {
        this.statusText.textContent = text;
        if (isActive) {
            this.statusDiv.classList.add('active');
        } else {
            this.statusDiv.classList.remove('active');
        }
    }

    showNotification(message) {
        // Check if notifications are supported and permitted
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                new Notification(message, {
                    icon: '👁️',
                    badge: '👁️',
                    requireInteraction: false,
                    silent: false
                });
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        new Notification(message, {
                            icon: '👁️',
                            badge: '👁️',
                            requireInteraction: false,
                            silent: false
                        });
                    }
                });
            }
        }
    }

    flashScreen() {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(14, 165, 233, 0.2);
            pointer-events: none;
            z-index: 10000;
            animation: flashAnimation 0.5s ease-out;
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes flashAnimation {
                0% { opacity: 0; }
                50% { opacity: 1; }
                100% { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(flash);
        
        setTimeout(() => {
            document.body.removeChild(flash);
            document.head.removeChild(style);
        }, 500);
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Load voices (Chrome/Edge requires this)
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.getVoices();
        };
    }

    // Initialize the blink reminder
    const blinkReminder = new BlinkReminder();

    // Request notification permission on load
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }

    // Prevent the page from being unloaded accidentally when reminder is active
    window.addEventListener('beforeunload', (e) => {
        if (blinkReminder.isRunning) {
            e.preventDefault();
            e.returnValue = 'Blink reminder is still running. Are you sure you want to leave?';
            return e.returnValue;
        }
    });

    // Keep the app running even when the tab is not active
    // This uses the Page Visibility API
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && blinkReminder.isRunning) {
            console.log('Tab hidden but reminder still active');
        } else if (!document.hidden && blinkReminder.isRunning) {
            console.log('Tab visible and reminder active');
        }
    });
});
