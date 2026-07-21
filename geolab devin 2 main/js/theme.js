// GeoLab Theme Module
// Handles theme switching and application

import Storage from './storage.js';

export function initTheme() {
    const settings = Storage.getSettings();
    applyTheme(settings.theme);

    // Listen for system theme changes
    if (settings.theme === 'auto') {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            applyTheme('auto');
        });
    }
}

export function applyTheme(theme) {
    if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
        document.documentElement.setAttribute('data-theme', theme);
    }
}

export function getCurrentTheme() {
    const settings = Storage.getSettings();
    if (settings.theme === 'auto') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return settings.theme;
}
