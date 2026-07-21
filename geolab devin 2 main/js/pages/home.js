// GeoLab Home Page
import Storage from '../storage.js';
import { CURRICULUM } from '../data/curriculum.js';
import { CURRICULUM_8_9_10 } from '../data/curriculum8-10.js';
import { renderContent } from '../ui.js';
import { formatDate } from '../utils.js';

export function renderHome() {
    const achievements = Storage.getAchievements();
    const continueLearning = Storage.getContinueLearning();
    const recentChapters = Storage.getRecentChapters();
    const progress = Storage.getProgress();

    // Merge all curriculum data
    const allClasses = {
        ...CURRICULUM,
        ...CURRICULUM_8_9_10
    };

    const html = `
        <div class="home-page animate-fadeIn">
            <!-- Welcome Section -->
            <section class="welcome-section mb-6">
                <div class="card gradient-card">
                    <h1 class="mb-2">Welcome to GeoLab! 👋</h1>
                    <p class="text-secondary mb-4">Your offline mathematics learning companion for Classes 6-10</p>
                    <div class="flex items-center gap-4">
                        <div class="streak-badge">
                            <span class="streak-number">${achievements.streak}</span>
                            <span class="streak-label">Day Streak 🔥</span>
                        </div>
                        <div class="progress-badge">
                            <span class="progress-number">${Object.keys(progress).length}</span>
                            <span class="progress-label">Lessons Completed</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Continue Learning -->
            ${continueLearning ? `
            <section class="continue-learning mb-6">
                <h2 class="mb-4">Continue Learning</h2>
                <div class="card continue-card hover-lift cursor-pointer" onclick="window.location.hash = '${continueLearning.url}'">
                    <div class="flex items-center gap-4">
                        <div class="chapter-icon">${continueLearning.icon || '📚'}</div>
                        <div class="flex-1">
                            <h3 class="mb-1">${continueLearning.title}</h3>
                            <p class="text-secondary text-sm">${continueLearning.subtitle || ''}</p>
                            <div class="progress-bar mt-2">
                                <div class="progress-fill" style="width: ${continueLearning.progress || 0}%"></div>
                            </div>
                        </div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Quick Stats -->
            <section class="quick-stats mb-6">
                <h2 class="mb-4">Your Progress</h2>
                <div class="grid grid-2">
                    <div class="card stat-card">
                        <div class="stat-icon">📚</div>
                        <div class="stat-value">${Object.keys(progress).length}</div>
                        <div class="stat-label">Lessons</div>
                    </div>
                    <div class="card stat-card">
                        <div class="stat-icon">🏆</div>
                        <div class="stat-value">${achievements.unlocked.length}</div>
                        <div class="stat-label">Achievements</div>
                    </div>
                    <div class="card stat-card">
                        <div class="stat-icon">🧪</div>
                        <div class="stat-value">${achievements.totalLabs || 0}</div>
                        <div class="stat-label">Labs</div>
                    </div>
                    <div class="card stat-card">
                        <div class="stat-icon">❓</div>
                        <div class="stat-value">${achievements.totalQuizzes || 0}</div>
                        <div class="stat-label">Quizzes</div>
                    </div>
                </div>
            </section>

            <!-- Classes Overview -->
            <section class="classes-overview mb-6">
                <h2 class="mb-4">Browse Classes</h2>
                <div class="grid grid-2">
                    ${Object.values(allClasses).map(classData => `
                        <div class="card class-card hover-lift cursor-pointer" onclick="window.location.hash = '#class-${classData.class}'">
                            <div class="class-icon">📖</div>
                            <h3>Class ${classData.class}</h3>
                            <p class="text-secondary text-sm">${classData.chapters.length} Chapters</p>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Recent Chapters -->
            ${recentChapters.length > 0 ? `
            <section class="recent-chapters mb-6">
                <h2 class="mb-4">Recent Chapters</h2>
                <div class="recent-list">
                    ${recentChapters.slice(0, 5).map(chapter => `
                        <div class="card recent-chapter hover-lift cursor-pointer" onclick="window.location.hash = '#chapter/${chapter.id}'">
                            <div class="flex items-center gap-3">
                                <div class="chapter-icon-sm">${chapter.icon || '📚'}</div>
                                <div class="flex-1">
                                    <h4 class="mb-1">${chapter.title}</h4>
                                    <p class="text-secondary text-xs">Visited ${formatDate(chapter.visitedAt, 'relative')}</p>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            <!-- Quick Actions -->
            <section class="quick-actions mb-6">
                <h2 class="mb-4">Quick Actions</h2>
                <div class="grid grid-2">
                    <div class="card action-card hover-lift cursor-pointer" onclick="window.location.hash = '#formulas'">
                        <div class="action-icon">📐</div>
                        <h4>Formula Board</h4>
                        <p class="text-secondary text-xs">Browse formulas</p>
                    </div>
                    <div class="card action-card hover-lift cursor-pointer" onclick="window.location.hash = '#labs'">
                        <div class="action-icon">🧪</div>
                        <h4>Virtual Labs</h4>
                        <p class="text-secondary text-xs">Interactive learning</p>
                    </div>
                    <div class="card action-card hover-lift cursor-pointer" onclick="window.location.hash = '#progress'">
                        <div class="action-icon">📊</div>
                        <h4>My Progress</h4>
                        <p class="text-secondary text-xs">Track your learning</p>
                    </div>
                    <div class="card action-card hover-lift cursor-pointer" onclick="window.location.hash = '#achievements'">
                        <div class="action-icon">🏆</div>
                        <h4>Achievements</h4>
                        <p class="text-secondary text-xs">View badges</p>
                    </div>
                </div>
            </section>

            <!-- Daily Challenge -->
            <section class="daily-challenge mb-6">
                <h2 class="mb-4">Daily Challenge</h2>
                <div class="card challenge-card">
                    <div class="flex items-center gap-4">
                        <div class="challenge-icon">🎯</div>
                        <div class="flex-1">
                            <h3 class="mb-1">Complete 3 Lessons Today</h3>
                            <p class="text-secondary text-sm">Keep your streak alive!</p>
                            <div class="progress-bar mt-2">
                                <div class="progress-fill" style="width: ${Math.min((achievements.totalLessons || 0) % 3 / 3 * 100, 100)}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `;

    renderContent(html);
}
