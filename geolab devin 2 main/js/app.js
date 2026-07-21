// GeoLab Main Application
// Entry point for the application

import Storage from './storage.js';
import router from './router.js';
import globalState from './state.js';
import { debounce, isMobile } from './utils.js';

// Import modules
import { initUI } from './ui.js';
import { renderHome } from './pages/home.js';
import { renderClasses } from './pages/classes.js';
import { renderChapter } from './pages/chapter.js';
import { renderLesson } from './pages/lesson.js';
import { renderFormulas } from './pages/formulas.js';
import { renderLabs } from './pages/labs.js';
import { renderProgress } from './pages/progress.js';
import { renderAchievements } from './pages/achievements.js';
import { renderBookmarks } from './pages/bookmarks.js';
import { initTheme } from './theme.js';
import { renderLab } from './labs/geometryLab.js';
import { renderQuiz } from './quiz.js';

class App {
    constructor() {
        this.initialized = false;
    }

    async init() {
        if (this.initialized) return;

        try {
            // Initialize theme
            initTheme();

            // Setup routes
            this.setupRoutes();

            // Initialize UI
            initUI();

            // Check daily streak
            this.checkDailyStreak();

            // Clean up old data for performance
            this.cleanupOldData();

            // Hide loading screen
            setTimeout(() => {
                const loadingScreen = document.getElementById('loading-screen');
                const mainContainer = document.getElementById('main-container');
                loadingScreen.classList.add('hidden');
                mainContainer.classList.remove('hidden');
            }, 500);

            this.initialized = true;
            console.log('GeoLab initialized successfully');
        } catch (error) {
            console.error('Failed to initialize GeoLab:', error);
            this.showError();
        }
    }

    setupRoutes() {
        // Home page
        router.addRoute('home', () => renderHome());

        // Classes page
        router.addRoute('classes', () => renderClasses());

        // Class detail page
        router.addRoute(/^class-(\d+)$/, (params) => {
            const classId = params[1];
            renderClasses(classId);
        }, true);

        // Chapter page
        router.addRoute(/^chapter\/(.+)$/, (params) => {
            const chapterId = params[1];
            renderChapter(chapterId);
        }, true);

        // Lesson page
        router.addRoute(/^lesson\/(.+)$/, (params) => {
            const lessonId = params[1];
            renderLesson(lessonId);
        }, true);

        // Formulas page
        router.addRoute('formulas', () => renderFormulas());

        // Labs page
        router.addRoute('labs', () => renderLabs());

        // Lab detail page
        router.addRoute(/^lab\/(.+)$/, (params) => {
            const labId = params[1];
            renderLab(labId);
        }, true);

        // Quiz page
        router.addRoute(/^lesson\/(.+)-quiz$/, (params) => {
            const quizId = params[1] + '-quiz';
            renderQuiz(quizId);
        }, true);

        // Progress page
        router.addRoute('progress', () => renderProgress());

        // Achievements page
        router.addRoute('achievements', () => renderAchievements());

        // Bookmarks page
        router.addRoute('bookmarks', () => renderBookmarks());
    }

    checkDailyStreak() {
        const achievements = Storage.getAchievements();
        const today = new Date().toDateString();
        const lastDate = achievements.lastStreakDate;

        if (lastDate !== today) {
            // Check if streak should continue
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastDate !== yesterday.toDateString()) {
                // Streak broken, reset to 0
                achievements.streak = 0;
                Storage.setAchievements(achievements);
            }
        }
    }

    // Performance optimization: Clean up unused data
    cleanupOldData() {
        try {
            const achievements = Storage.getAchievements();
            const quizResults = Storage.getQuizResults();
            const recentChapters = Storage.getRecentChapters();
            
            // Keep only last 50 quiz results
            if (quizResults.length > 50) {
                Storage.setQuizResults(quizResults.slice(-50));
            }
            
            // Keep only last 20 recent chapters
            if (recentChapters.length > 20) {
                Storage.setRecentChapters(recentChapters.slice(-20));
            }
            
            // Clean up old formula history (keep last 30)
            const formulaHistory = Storage.getFormulaHistory();
            if (formulaHistory.length > 30) {
                Storage.setFormulaHistory(formulaHistory.slice(-30));
            }
        } catch (error) {
            console.error('Cleanup failed:', error);
        }
    }

    showError() {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.innerHTML = `
            <div class="error-content">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p class="error-text">Failed to load GeoLab</p>
                <button onclick="location.reload()" class="btn btn-primary">Retry</button>
            </div>
        `;
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const app = new App();
        app.init();
    });
} else {
    const app = new App();
    app.init();
}

// Export for debugging
window.GeoLab = {
    Storage,
    router,
    state: globalState,
    app: new App()
};
