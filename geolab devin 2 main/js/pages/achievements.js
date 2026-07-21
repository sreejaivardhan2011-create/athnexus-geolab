// GeoLab Achievements Page
import Storage from '../storage.js';
import { renderContent } from '../ui.js';

const ACHIEVEMENTS_LIST = [
    { id: 'first_lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', condition: (a) => a.totalLessons >= 1 },
    { id: 'lesson_10', name: 'Dedicated Learner', description: 'Complete 10 lessons', icon: '📚', condition: (a) => a.totalLessons >= 10 },
    { id: 'lesson_50', name: 'Knowledge Seeker', description: 'Complete 50 lessons', icon: '🎓', condition: (a) => a.totalLessons >= 50 },
    { id: 'lesson_100', name: 'Math Master', description: 'Complete 100 lessons', icon: '🏆', condition: (a) => a.totalLessons >= 100 },
    { id: 'streak_3', name: 'On Fire', description: 'Maintain a 3-day streak', icon: '🔥', condition: (a) => a.streak >= 3 },
    { id: 'streak_7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '⚡', condition: (a) => a.streak >= 7 },
    { id: 'streak_30', name: 'Monthly Champion', description: 'Maintain a 30-day streak', icon: '👑', condition: (a) => a.streak >= 30 },
    { id: 'quiz_5', name: 'Quiz Beginner', description: 'Complete 5 quizzes', icon: '❓', condition: (a) => a.totalQuizzes >= 5 },
    { id: 'quiz_20', name: 'Quiz Expert', description: 'Complete 20 quizzes', icon: '🧠', condition: (a) => a.totalQuizzes >= 20 },
    { id: 'lab_5', name: 'Lab Explorer', description: 'Use 5 different labs', icon: '🧪', condition: (a) => a.totalLabs >= 5 },
    { id: 'lab_15', name: 'Lab Master', description: 'Use 15 different labs', icon: '🔬', condition: (a) => a.totalLabs >= 15 },
    { id: 'perfect_quiz', name: 'Perfect Score', description: 'Get 100% on a quiz', icon: '💯', condition: (a) => a.unlocked.includes('perfect_quiz') },
    { id: 'bookmark_10', name: 'Collector', description: 'Bookmark 10 items', icon: '🔖', condition: (a) => a.unlocked.includes('bookmark_10') },
    { id: 'class_6_complete', name: 'Class 6 Graduate', description: 'Complete all Class 6 lessons', icon: '🎓', condition: (a) => a.unlocked.includes('class_6_complete') },
    { id: 'class_7_complete', name: 'Class 7 Graduate', description: 'Complete all Class 7 lessons', icon: '🎓', condition: (a) => a.unlocked.includes('class_7_complete') },
    { id: 'class_8_complete', name: 'Class 8 Graduate', description: 'Complete all Class 8 lessons', icon: '🎓', condition: (a) => a.unlocked.includes('class_8_complete') },
    { id: 'class_9_complete', name: 'Class 9 Graduate', description: 'Complete all Class 9 lessons', icon: '🎓', condition: (a) => a.unlocked.includes('class_9_complete') },
    { id: 'class_10_complete', name: 'Class 10 Graduate', description: 'Complete all Class 10 lessons', icon: '🎓', condition: (a) => a.unlocked.includes('class_10_complete') }
];

export function renderAchievements() {
    const achievements = Storage.getAchievements();
    const bookmarks = Storage.getBookmarks();

    // Check bookmark achievement
    if (bookmarks.length >= 10 && !achievements.unlocked.includes('bookmark_10')) {
        achievements.unlocked.push('bookmark_10');
        Storage.setAchievements(achievements);
    }

    const unlockedCount = achievements.unlocked.length;
    const totalCount = ACHIEVEMENTS_LIST.length;
    const completionRate = (unlockedCount / totalCount) * 100;

    const html = `
        <div class="achievements-page animate-fadeIn">
            <h1 class="mb-6">Achievements</h1>
            
            <!-- Stats -->
            <section class="achievement-stats mb-6">
                <div class="card stats-summary">
                    <div class="flex items-center justify-between mb-4">
                        <h2>Your Achievements</h2>
                        <span class="badge badge-primary">${unlockedCount}/${totalCount}</span>
                    </div>
                    <div class="progress-bar mb-4">
                        <div class="progress-fill" style="width: ${completionRate}%"></div>
                    </div>
                    <div class="grid grid-3">
                        <div class="stat-item text-center">
                            <div class="stat-value">${unlockedCount}</div>
                            <div class="stat-label">Unlocked</div>
                        </div>
                        <div class="stat-item text-center">
                            <div class="stat-value">${totalCount - unlockedCount}</div>
                            <div class="stat-label">Locked</div>
                        </div>
                        <div class="stat-item text-center">
                            <div class="stat-value">${completionRate.toFixed(0)}%</div>
                            <div class="stat-label">Complete</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Streak Display -->
            <section class="streak-display mb-6">
                <div class="card streak-card">
                    <div class="flex items-center gap-4">
                        <div class="streak-icon">🔥</div>
                        <div class="flex-1">
                            <h3>Current Streak</h3>
                            <p class="text-secondary">Keep learning to maintain your streak!</p>
                        </div>
                        <div class="streak-count">
                            <span class="streak-number">${achievements.streak}</span>
                            <span class="streak-label">Days</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Achievements Grid -->
            <section class="achievements-grid">
                <h2 class="mb-4">All Achievements</h2>
                <div class="grid grid-2">
                    ${ACHIEVEMENTS_LIST.map(achievement => {
                        const isUnlocked = achievements.unlocked.includes(achievement.id);
                        return `
                            <div class="card achievement-card ${isUnlocked ? 'unlocked' : 'locked'} hover-lift">
                                <div class="achievement-icon">${isUnlocked ? achievement.icon : '🔒'}</div>
                                <div class="achievement-info">
                                    <h3 class="achievement-name">${achievement.name}</h3>
                                    <p class="achievement-description text-secondary text-sm">${achievement.description}</p>
                                </div>
                                ${isUnlocked ? '<div class="achievement-badge">✓</div>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </section>
        </div>
    `;

    renderContent(html);
}

export function unlockAchievement(achievementId) {
    const achievements = Storage.getAchievements();
    if (!achievements.unlocked.includes(achievementId)) {
        achievements.unlocked.push(achievementId);
        Storage.setAchievements(achievements);
        
        const achievement = ACHIEVEMENTS_LIST.find(a => a.id === achievementId);
        if (achievement) {
            showToast(`Achievement Unlocked: ${achievement.name}! 🏆`, 'success');
        }
    }
}
