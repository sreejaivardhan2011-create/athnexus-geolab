// GeoLab Progress Page
import Storage from '../storage.js';
import { CURRICULUM } from '../data/curriculum.js';
import { CURRICULUM_8_9_10 } from '../data/curriculum8-10.js';
import { renderContent } from '../ui.js';

export function renderProgress() {
    const progress = Storage.getProgress();
    const achievements = Storage.getAchievements();
    const quizResults = Storage.getQuizResults();

    const allClasses = {
        ...CURRICULUM,
        ...CURRICULUM_8_9_10
    };

    // Calculate overall statistics
    const totalLessons = Object.values(allClasses).reduce((sum, classData) => {
        return sum + classData.chapters.reduce((chSum, ch) => chSum + ch.lessons.length, 0);
    }, 0);

    const completedLessons = Object.values(progress).filter(p => p.completed).length;
    const completionRate = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

    // Calculate class-wise progress
    const classProgress = Object.values(allClasses).map(classData => {
        const classLessons = classData.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
        const classCompleted = Object.keys(progress).filter(key => {
            const [classId] = key.split('_');
            return parseInt(classId) === classData.class && progress[key].completed;
        }).length;
        
        return {
            class: classData.class,
            total: classLessons,
            completed: classCompleted,
            rate: classLessons > 0 ? (classCompleted / classLessons) * 100 : 0
        };
    });

    const html = `
        <div class="progress-page animate-fadeIn">
            <h1 class="mb-6">Your Progress</h1>
            
            <!-- Overall Stats -->
            <section class="overall-stats mb-6">
                <div class="card stats-summary">
                    <h2 class="mb-4">Overall Progress</h2>
                    <div class="stats-grid grid grid-2">
                        <div class="stat-item">
                            <div class="stat-value">${completionRate.toFixed(1)}%</div>
                            <div class="stat-label">Completion Rate</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${completedLessons}/${totalLessons}</div>
                            <div class="stat-label">Lessons Completed</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${achievements.streak}</div>
                            <div class="stat-label">Day Streak 🔥</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${quizResults.length}</div>
                            <div class="stat-label">Quizzes Taken</div>
                        </div>
                    </div>
                    <div class="progress-bar mt-4">
                        <div class="progress-fill" style="width: ${completionRate}%"></div>
                    </div>
                </div>
            </section>

            <!-- Class-wise Progress -->
            <section class="class-progress mb-6">
                <h2 class="mb-4">Progress by Class</h2>
                <div class="class-progress-list">
                    ${classProgress.map(cp => `
                        <div class="card class-progress-item mb-3">
                            <div class="flex items-center justify-between mb-2">
                                <h3>Class ${cp.class}</h3>
                                <span class="badge ${cp.rate >= 75 ? 'badge-success' : cp.rate >= 50 ? 'badge-warning' : 'badge-secondary'}">
                                    ${cp.rate.toFixed(1)}%
                                </span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${cp.rate}%"></div>
                            </div>
                            <p class="text-secondary text-sm mt-2">${cp.completed} of ${cp.total} lessons completed</p>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Recent Activity -->
            <section class="recent-activity mb-6">
                <h2 class="mb-4">Recent Activity</h2>
                <div class="activity-list">
                    ${Object.entries(progress)
                        .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
                        .slice(0, 10)
                        .map(([key, data]) => {
                            const [classId, chapterId, lessonId] = key.split('_');
                            const date = data.updatedAt ? new Date(data.updatedAt).toLocaleDateString() : 'Unknown';
                            return `
                                <div class="card activity-item mb-3">
                                    <div class="flex items-center gap-3">
                                        <div class="activity-icon">
                                            ${data.completed ? '✅' : '📖'}
                                        </div>
                                        <div class="flex-1">
                                            <h4>Class ${classId} - ${chapterId}</h4>
                                            <p class="text-secondary text-sm">${date}</p>
                                        </div>
                                        ${data.completed ? '<span class="badge badge-success">Complete</span>' : ''}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                </div>
            </section>

            <!-- Quiz Results -->
            ${quizResults.length > 0 ? `
            <section class="quiz-results mb-6">
                <h2 class="mb-4">Quiz Results</h2>
                <div class="quiz-results-list">
                    ${quizResults.slice(-5).reverse().map(result => `
                        <div class="card quiz-result-item mb-3">
                            <div class="flex items-center justify-between">
                                <div>
                                    <h4>${result.title || 'Quiz'}</h4>
                                    <p class="text-secondary text-sm">${new Date(result.timestamp).toLocaleDateString()}</p>
                                </div>
                                <div class="quiz-score">
                                    <span class="badge ${result.score >= 80 ? 'badge-success' : result.score >= 60 ? 'badge-warning' : 'badge-danger'}">
                                        ${result.score}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            <!-- Reset Progress -->
            <section class="reset-progress">
                <div class="card reset-card">
                    <h3>Reset Progress</h3>
                    <p class="text-secondary mb-4">This will clear all your progress data. This action cannot be undone.</p>
                    <button class="btn btn-danger" onclick="resetProgress()">
                        Reset All Progress
                    </button>
                </div>
            </section>
        </div>
    `;

    renderContent(html);
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        Storage.setProgress({});
        Storage.setAchievements({
            unlocked: [],
            streak: 0,
            lastStreakDate: null,
            totalLessons: 0,
            totalQuizzes: 0,
            totalLabs: 0
        });
        Storage.setQuizResults([]);
        location.reload();
    }
}

window.resetProgress = resetProgress;
