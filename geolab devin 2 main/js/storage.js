// GeoLab Storage Module
// LocalStorage wrapper with error handling and type safety

const STORAGE_KEYS = {
    PROGRESS: 'geolab_progress',
    ACHIEVEMENTS: 'geolab_achievements',
    SETTINGS: 'geolab_settings',
    BOOKMARKS: 'geolab_bookmarks',
    QUIZ_RESULTS: 'geolab_quiz_results',
    FORMULA_HISTORY: 'geolab_formula_history',
    DAILY_STREAK: 'geolab_daily_streak',
    LAST_VISIT: 'geolab_last_visit',
    CONTINUE_LEARNING: 'geolab_continue_learning',
    RECENT_CHAPTERS: 'geolab_recent_chapters'
};

class Storage {
    static get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            if (item === null) return defaultValue;
            return JSON.parse(item);
        } catch (error) {
            console.error(`Storage get error for key ${key}:`, error);
            return defaultValue;
        }
    }

    static set(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
            return true;
        } catch (error) {
            console.error(`Storage set error for key ${key}:`, error);
            return false;
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Storage remove error for key ${key}:`, error);
            return false;
        }
    }

    static clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Storage clear error:', error);
            return false;
        }
    }

    static has(key) {
        try {
            return localStorage.getItem(key) !== null;
        } catch (error) {
            console.error(`Storage has error for key ${key}:`, error);
            return false;
        }
    }

    // Progress Management
    static getProgress() {
        return this.get(STORAGE_KEYS.PROGRESS, {});
    }

    static setProgress(progress) {
        return this.set(STORAGE_KEYS.PROGRESS, progress);
    }

    static updateLessonProgress(classId, chapterId, lessonId, data) {
        const progress = this.getProgress();
        const key = `${classId}_${chapterId}_${lessonId}`;
        progress[key] = { ...progress[key], ...data, updatedAt: Date.now() };
        return this.setProgress(progress);
    }

    static getLessonProgress(classId, chapterId, lessonId) {
        const progress = this.getProgress();
        const key = `${classId}_${chapterId}_${lessonId}`;
        return progress[key] || null;
    }

    // Achievement Management
    static getAchievements() {
        return this.get(STORAGE_KEYS.ACHIEVEMENTS, {
            unlocked: [],
            streak: 0,
            lastStreakDate: null,
            totalLessons: 0,
            totalQuizzes: 0,
            totalLabs: 0
        });
    }

    static setAchievements(achievements) {
        return this.set(STORAGE_KEYS.ACHIEVEMENTS, achievements);
    }

    static unlockAchievement(achievementId) {
        const achievements = this.getAchievements();
        if (!achievements.unlocked.includes(achievementId)) {
            achievements.unlocked.push(achievementId);
            return this.setAchievements(achievements);
        }
        return true;
    }

    static updateStreak() {
        const achievements = this.getAchievements();
        const today = new Date().toDateString();
        const lastDate = achievements.lastStreakDate;

        if (lastDate === today) {
            return achievements.streak;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastDate === yesterday.toDateString()) {
            achievements.streak++;
        } else if (lastDate !== today) {
            achievements.streak = 1;
        }

        achievements.lastStreakDate = today;
        this.setAchievements(achievements);
        return achievements.streak;
    }

    // Settings Management
    static getSettings() {
        return this.get(STORAGE_KEYS.SETTINGS, {
            theme: 'light',
            fontSize: 'medium',
            animations: true,
            sound: true
        });
    }

    static setSettings(settings) {
        return this.set(STORAGE_KEYS.SETTINGS, settings);
    }

    static updateSetting(key, value) {
        const settings = this.getSettings();
        settings[key] = value;
        return this.setSettings(settings);
    }

    // Bookmarks Management
    static getBookmarks() {
        return this.get(STORAGE_KEYS.BOOKMARKS, []);
    }

    static setBookmarks(bookmarks) {
        return this.set(STORAGE_KEYS.BOOKMARKS, bookmarks);
    }

    static addBookmark(bookmark) {
        const bookmarks = this.getBookmarks();
        const exists = bookmarks.some(b => b.id === bookmark.id);
        if (!exists) {
            bookmarks.push({ ...bookmark, createdAt: Date.now() });
            return this.setBookmarks(bookmarks);
        }
        return true;
    }

    static removeBookmark(id) {
        const bookmarks = this.getBookmarks();
        const filtered = bookmarks.filter(b => b.id !== id);
        return this.setBookmarks(filtered);
    }

    // Quiz Results Management
    static getQuizResults() {
        return this.get(STORAGE_KEYS.QUIZ_RESULTS, []);
    }

    static setQuizResults(results) {
        return this.set(STORAGE_KEYS.QUIZ_RESULTS, results);
    }

    static addQuizResult(result) {
        const results = this.getQuizResults();
        results.push({ ...result, timestamp: Date.now() });
        return this.setQuizResults(results);
    }

    // Formula History Management
    static getFormulaHistory() {
        return this.get(STORAGE_KEYS.FORMULA_HISTORY, []);
    }

    static setFormulaHistory(history) {
        return this.set(STORAGE_KEYS.FORMULA_HISTORY, history);
    }

    static addFormulaToHistory(formulaId) {
        const history = this.getFormulaHistory();
        history.unshift(formulaId);
        // Keep only last 50
        if (history.length > 50) history.pop();
        return this.setFormulaHistory(history);
    }

    // Continue Learning
    static getContinueLearning() {
        return this.get(STORAGE_KEYS.CONTINUE_LEARNING, null);
    }

    static setContinueLearning(data) {
        return this.set(STORAGE_KEYS.CONTINUE_LEARNING, data);
    }

    // Recent Chapters
    static getRecentChapters() {
        return this.get(STORAGE_KEYS.RECENT_CHAPTERS, []);
    }

    static setRecentChapters(chapters) {
        return this.set(STORAGE_KEYS.RECENT_CHAPTERS, chapters);
    }

    static addRecentChapter(chapter) {
        const chapters = this.getRecentChapters();
        const exists = chapters.some(c => c.id === chapter.id);
        if (exists) {
            // Move to top
            const filtered = chapters.filter(c => c.id !== chapter.id);
            filtered.unshift({ ...chapter, visitedAt: Date.now() });
            return this.setRecentChapters(filtered);
        }
        chapters.unshift({ ...chapter, visitedAt: Date.now() });
        // Keep only last 10
        if (chapters.length > 10) chapters.pop();
        return this.setRecentChapters(chapters);
    }

    // Export/Import for backup
    static exportData() {
        const data = {};
        Object.values(STORAGE_KEYS).forEach(key => {
            data[key] = this.get(key);
        });
        return JSON.stringify(data);
    }

    static importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            Object.entries(data).forEach(([key, value]) => {
                this.set(key, value);
            });
            return true;
        } catch (error) {
            console.error('Import data error:', error);
            return false;
        }
    }
}

export default Storage;
export { STORAGE_KEYS };
