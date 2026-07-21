// GeoLab UI Module
// Handles UI interactions and components

import Storage from './storage.js';
import globalState from './state.js';
import { debounce } from './utils.js';
import { CURRICULUM } from './data/curriculum.js';
import { CURRICULUM_8_9_10 } from './data/curriculum8-10.js';
import { FORMULAS } from './data/formulas.js';

export function initUI() {
    initSidebar();
    initBottomNav();
    initSearch();
    initSettings();
    initToasts();
}

// Sidebar
function initSidebar() {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebar-close');
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);

    const toggleSidebar = (open) => {
        sidebar.classList.toggle('open', open);
        overlay.classList.toggle('active', open);
        globalState.set('sidebarOpen', open);
    };

    menuToggle.addEventListener('click', () => toggleSidebar(true));
    sidebarClose.addEventListener('click', () => toggleSidebar(false));
    overlay.addEventListener('click', () => toggleSidebar(false));

    // Close sidebar on route change
    globalState.subscribe('sidebarOpen', (isOpen) => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
}

// Bottom Navigation
function initBottomNav() {
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const sidebarLinks = document.querySelectorAll('.nav-link');

    const updateActiveNav = (page) => {
        bottomNavItems.forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });
        sidebarLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });
    };

    bottomNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            window.location.hash = page;
        });
    });

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const page = link.dataset.page;
            updateActiveNav(page);
        });
    });

    // Update on hash change
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(1) || 'home';
        const page = hash.split('?')[0];
        updateActiveNav(page);
    });

    // Initial update
    const initialHash = window.location.hash.slice(1) || 'home';
    updateActiveNav(initialHash);
}

// Search
function initSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchModal = document.getElementById('search-modal');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    const openSearch = () => {
        searchModal.classList.remove('hidden');
        setTimeout(() => searchModal.classList.add('active'), 10);
        searchInput.focus();
    };

    const closeSearch = () => {
        searchModal.classList.remove('active');
        setTimeout(() => searchModal.classList.add('hidden'), 300);
        searchInput.value = '';
        searchResults.innerHTML = '';
    };

    searchBtn.addEventListener('click', openSearch);
    searchClose.addEventListener('click', closeSearch);
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearch();
    });

    // Search functionality
    const performSearch = debounce((query) => {
        if (!query.trim()) {
            searchResults.innerHTML = '';
            return;
        }
        const results = searchContent(query);
        renderSearchResults(results);
    }, 300);

    searchInput.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            closeSearch();
        }
    });
}

function searchContent(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();

    // Search through all chapters
    Object.values(CURRICULUM).forEach(classData => {
        classData.chapters.forEach(chapter => {
            if (chapter.title.toLowerCase().includes(lowerQuery) ||
                chapter.description.toLowerCase().includes(lowerQuery)) {
                results.push({
                    type: 'chapter',
                    id: chapter.id,
                    title: chapter.title,
                    subtitle: `Class ${classData.class}`,
                    url: `#chapter/${chapter.id}`
                });
            }

            // Search lessons
            chapter.lessons.forEach(lesson => {
                if (lesson.title.toLowerCase().includes(lowerQuery)) {
                    results.push({
                        type: 'lesson',
                        id: lesson.id,
                        title: lesson.title,
                        subtitle: chapter.title,
                        url: `#lesson/${lesson.id}`
                    });
                }
            });
        });
    });

    // Search formulas
    FORMULAS.forEach(formula => {
        if (formula.name.toLowerCase().includes(lowerQuery) ||
            formula.category.toLowerCase().includes(lowerQuery)) {
            results.push({
                type: 'formula',
                id: formula.id,
                title: formula.name,
                subtitle: formula.category,
                url: '#formulas'
            });
        }
    });

    return results.slice(0, 20);
}

function renderSearchResults(results) {
    const container = document.getElementById('search-results');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="text-center p-4 text-muted">
                <p>No results found</p>
            </div>
        `;
        return;
    }

    container.innerHTML = results.map(result => `
        <div class="search-result-item" data-url="${result.url}">
            <div class="search-result-title">${result.title}</div>
            <div class="search-result-subtitle">${result.subtitle}</div>
        </div>
    `).join('');

    // Add click handlers
    container.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
            window.location.hash = item.dataset.url;
            document.getElementById('search-close').click();
        });
    });
}

// Settings
function initSettings() {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const settingsClose = document.getElementById('settings-close');
    const themeSelect = document.getElementById('theme-select');
    const fontSizeSelect = document.getElementById('font-size-select');
    const animationsToggle = document.getElementById('animations-toggle');
    const soundToggle = document.getElementById('sound-toggle');
    const clearDataBtn = document.getElementById('clear-data-btn');

    const openSettings = () => {
        settingsModal.classList.remove('hidden');
        setTimeout(() => settingsModal.classList.add('active'), 10);
        loadSettings();
    };

    const closeSettings = () => {
        settingsModal.classList.remove('active');
        setTimeout(() => settingsModal.classList.add('hidden'), 300);
    };

    settingsBtn.addEventListener('click', openSettings);
    settingsClose.addEventListener('click', closeSettings);
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) closeSettings();
    });

    function loadSettings() {
        const settings = Storage.getSettings();
        themeSelect.value = settings.theme;
        fontSizeSelect.value = settings.fontSize;
        animationsToggle.checked = settings.animations;
        soundToggle.checked = settings.sound;
    }

    themeSelect.addEventListener('change', (e) => {
        Storage.updateSetting('theme', e.target.value);
        applyTheme(e.target.value);
    });

    fontSizeSelect.addEventListener('change', (e) => {
        Storage.updateSetting('fontSize', e.target.value);
        applyFontSize(e.target.value);
    });

    animationsToggle.addEventListener('change', (e) => {
        Storage.updateSetting('animations', e.target.checked);
        applyAnimations(e.target.checked);
    });

    soundToggle.addEventListener('change', (e) => {
        Storage.updateSetting('sound', e.target.checked);
    });

    clearDataBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            Storage.clear();
            location.reload();
        }
    });
}

function applyTheme(theme) {
    if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
        document.documentElement.setAttribute('data-theme', theme);
    }
    globalState.set('theme', theme);
}

function applyFontSize(size) {
    const sizes = { small: '14px', medium: '16px', large: '18px' };
    document.documentElement.style.fontSize = sizes[size];
}

function applyAnimations(enabled) {
    document.documentElement.style.setProperty('--animations-enabled', enabled ? '1' : '0');
}

// Toast Notifications
function initToasts() {
    // Toast container already exists in HTML
}

export function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type} animate-fadeIn`;
    toast.innerHTML = `<p>${message}</p>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('animate-fadeIn');
        toast.classList.add('animate-fadeOut');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Loading State
export function showLoading() {
    globalState.set('isLoading', true);
}

export function hideLoading() {
    globalState.set('isLoading', false);
}

// Render helper
export function renderContent(html) {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = html;
    mainContent.classList.add('page-enter');
    setTimeout(() => mainContent.classList.remove('page-enter'), 300);
    
    // Scroll to top
    window.scrollTo(0, 0);
}
