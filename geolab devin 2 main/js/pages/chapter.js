// GeoLab Chapter Page
import Storage from '../storage.js';
import { CURRICULUM } from '../data/curriculum.js';
import { CURRICULUM_8_9_10 } from '../data/curriculum8-10.js';
import { renderContent, showToast } from '../ui.js';
import { renderQuiz } from '../quiz.js';

export function renderChapter(chapterId) {
    const allClasses = {
        ...CURRICULUM,
        ...CURRICULUM_8_9_10
    };

    // Find the chapter
    let chapter = null;
    let classData = null;

    for (const key in allClasses) {
        const found = allClasses[key].chapters.find(ch => ch.id === chapterId);
        if (found) {
            chapter = found;
            classData = allClasses[key];
            break;
        }
    }

    if (!chapter) {
        renderContent('<div class="error">Chapter not found</div>');
        return;
    }

    // Add to recent chapters
    Storage.addRecentChapter({
        id: chapter.id,
        title: chapter.title,
        icon: chapter.icon
    });

    const html = `
        <div class="chapter-page animate-fadeIn">
            <button class="btn btn-secondary mb-4" onclick="window.location.hash = '#class-${classData.class}'">
                ← Back to Class ${classData.class}
            </button>
            
            <div class="chapter-header-card card mb-6">
                <div class="flex items-center gap-4">
                    <div class="chapter-icon-large">${chapter.icon}</div>
                    <div>
                        <h1 class="mb-1">Chapter ${chapter.number}: ${chapter.title}</h1>
                        <p class="text-secondary">${chapter.description}</p>
                    </div>
                </div>
            </div>

            <!-- Chapter Overview -->
            <section class="chapter-overview mb-6">
                <h2 class="mb-4">Chapter Overview</h2>
                <div class="card">
                    <div class="overview-grid grid grid-2">
                        <div class="overview-item">
                            <div class="overview-icon">📚</div>
                            <div class="overview-value">${chapter.lessons.length}</div>
                            <div class="overview-label">Lessons</div>
                        </div>
                        <div class="overview-item">
                            <div class="overview-icon">🧪</div>
                            <div class="overview-value">${chapter.lab ? 'Yes' : 'No'}</div>
                            <div class="overview-label">Virtual Lab</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Lessons List -->
            <section class="lessons-section mb-6">
                <h2 class="mb-4">Lessons</h2>
                <div class="lessons-list stagger-children">
                    ${chapter.lessons.map((lesson, index) => {
                        const progress = Storage.getLessonProgress(classData.class, chapter.id, lesson.id);
                        const isCompleted = progress?.completed;
                        const typeIcon = getLessonTypeIcon(lesson.type);
                        
                        return `
                            <div class="card lesson-card hover-lift cursor-pointer animate-fadeIn"
                                 style="animation-delay: ${index * 0.05}s"
                                 onclick="window.location.hash = '#lesson/${lesson.id}'">
                                <div class="lesson-header">
                                    <div class="lesson-type-icon">${typeIcon}</div>
                                    <div class="lesson-info">
                                        <h3 class="lesson-title">${lesson.title}</h3>
                                        <span class="lesson-type-badge">${lesson.type}</span>
                                    </div>
                                    ${isCompleted ? `
                                        <div class="lesson-completed">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                            </svg>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </section>

            <!-- Virtual Lab -->
            ${chapter.lab ? `
            <section class="lab-section mb-6">
                <h2 class="mb-4">Virtual Lab</h2>
                <div class="card lab-card hover-lift cursor-pointer" onclick="window.location.hash = '#lab/${chapter.lab}'">
                    <div class="flex items-center gap-4">
                        <div class="lab-icon">🧪</div>
                        <div class="flex-1">
                            <h3>Open ${chapter.lab} Lab</h3>
                            <p class="text-secondary text-sm">Interactive learning experience</p>
                        </div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </div>
                </div>
            </section>
            ` : ''}

            <!-- Chapter Quiz -->
            <section class="quiz-section mb-6">
                <h2 class="mb-4">Chapter Quiz</h2>
                <div class="card quiz-card hover-lift cursor-pointer" 
                     onclick="handleChapterQuizClick('${chapter.id}-quiz')">
                    <div class="flex items-center gap-4">
                        <div class="quiz-icon">❓</div>
                        <div class="flex-1">
                            <h3>Take Chapter Quiz</h3>
                            <p class="text-secondary text-sm">Test your knowledge</p>
                        </div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </div>
                </div>
            </section>
        </div>
    `;

    renderContent(html);
}

function getLessonTypeIcon(type) {
    const icons = {
        theory: '📖',
        interactive: '🎮',
        quiz: '❓',
        lab: '🧪'
    };
    return icons[type] || '📚';
}

function handleChapterQuizClick(quizId) {
    window.location.hash = `#lesson/${quizId}`;
}

window.handleChapterQuizClick = handleChapterQuizClick;
