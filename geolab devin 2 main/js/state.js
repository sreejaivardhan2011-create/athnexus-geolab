// GeoLab State Management
// Simple reactive state management

class State {
    constructor() {
        this.state = {};
        this.listeners = new Map();
    }

    get(key) {
        return this.state[key];
    }

    set(key, value) {
        const oldValue = this.state[key];
        this.state[key] = value;
        this.notify(key, value, oldValue);
    }

    update(key, updater) {
        const oldValue = this.state[key];
        const newValue = updater(oldValue);
        this.state[key] = newValue;
        this.notify(key, newValue, oldValue);
    }

    subscribe(key, listener) {
        if (!this.listeners.has(key)) {
            this.listeners.set(key, new Set());
        }
        this.listeners.get(key).add(listener);
        
        // Return unsubscribe function
        return () => {
            this.listeners.get(key)?.delete(listener);
        };
    }

    notify(key, newValue, oldValue) {
        const listeners = this.listeners.get(key);
        if (listeners) {
            listeners.forEach(listener => listener(newValue, oldValue));
        }
    }

    // Batch updates
    batch(updates) {
        Object.entries(updates).forEach(([key, value]) => {
            this.state[key] = value;
        });
        
        // Notify all listeners
        Object.keys(updates).forEach(key => {
            this.notify(key, updates[key], this.state[key]);
        });
    }

    // Reset state
    reset() {
        const oldState = { ...this.state };
        this.state = {};
        Object.keys(oldState).forEach(key => {
            this.notify(key, undefined, oldState[key]);
        });
    }
}

// Global state instance
const globalState = new State();

// Initial state
globalState.state = {
    currentClass: null,
    currentChapter: null,
    currentLesson: null,
    user: null,
    theme: Storage.getSettings().theme,
    isLoading: false,
    sidebarOpen: false
};

export default globalState;
