// GeoLab Lesson Page
import Storage from '../storage.js';
import { CURRICULUM } from '../data/curriculum.js';
import { CURRICULUM_8_9_10 } from '../data/curriculum8-10.js';
import { renderContent, showToast } from '../ui.js';
import { LESSON_CONTENT } from '../data/lessonContent.js';
import { renderQuiz } from '../quiz.js';

export function renderLesson(lessonId) {
    const allClasses = {
        ...CURRICULUM,
        ...CURRICULUM_8_9_10
    };

    // Find the lesson
    let lesson = null;
    let chapter = null;
    let classData = null;

    for (const key in allClasses) {
        for (const ch of allClasses[key].chapters) {
            const found = ch.lessons.find(l => l.id === lessonId);
            if (found) {
                lesson = found;
                chapter = ch;
                classData = allClasses[key];
                break;
            }
        }
        if (lesson) break;
    }

    if (!lesson) {
        renderContent('<div class="error">Lesson not found</div>');
        return;
    }

    // Get lesson content
    const content = LESSON_CONTENT[lessonId] || getDefaultContent(lesson);

    const html = `
        <div class="lesson-page animate-fadeIn">
            <button class="btn btn-secondary mb-4" onclick="window.location.hash = '#chapter/${chapter.id}'">
                ← Back to Chapter
            </button>
            
            <div class="lesson-header mb-6">
                <h1 class="mb-2">${lesson.title}</h1>
                <div class="flex items-center gap-4 text-secondary text-sm">
                    <span>Class ${classData.class}</span>
                    <span>•</span>
                    <span>Chapter ${chapter.number}</span>
                    <span>•</span>
                    <span class="badge badge-secondary">${lesson.type}</span>
                </div>
            </div>

            <!-- Lesson Content -->
            <div class="lesson-content card mb-6">
                ${content}
            </div>

            <!-- Lesson Actions -->
            <div class="lesson-actions flex gap-4 mb-6">
                <button class="btn btn-primary flex-1" onclick="completeLesson('${classData.class}', '${chapter.id}', '${lesson.id}')">
                    ✓ Mark as Complete
                </button>
                <button class="btn btn-secondary" onclick="bookmarkLesson('${lessonId}', '${lesson.title}')">
                    🔖 Bookmark
                </button>
            </div>

            <!-- Navigation -->
            <div class="lesson-navigation flex justify-between">
                ${getPreviousLesson(chapter, lesson) ? `
                    <button class="btn btn-secondary" onclick="window.location.hash = '#lesson/${getPreviousLesson(chapter, lesson).id}'">
                        ← Previous
                    </button>
                ` : '<div></div>'}
                ${getNextLesson(chapter, lesson) ? `
                    <button class="btn btn-primary" onclick="window.location.hash = '#lesson/${getNextLesson(chapter, lesson).id}'">
                        Next →
                    </button>
                ` : `
                    <button class="btn btn-primary" onclick="handleQuizClick('${chapter.id}-quiz')">
                        Take Quiz →
                    </button>
                `}
            </div>
        </div>
    `;

    renderContent(html);
}

function completeLesson(classId, chapterId, lessonId) {
    Storage.updateLessonProgress(classId, chapterId, lessonId, {
        completed: true,
        completedAt: Date.now()
    });
    
    // Update achievements
    const achievements = Storage.getAchievements();
    achievements.totalLessons++;
    Storage.setAchievements(achievements);
    
    // Update daily streak
    Storage.updateStreak();
    
    showToast('Lesson completed! 🎉', 'success');
}

function bookmarkLesson(lessonId, title) {
    Storage.addBookmark({
        id: lessonId,
        title: title,
        type: 'lesson'
    });
    showToast('Lesson bookmarked! 🔖', 'success');
}

function getPreviousLesson(chapter, currentLesson) {
    const index = chapter.lessons.findIndex(l => l.id === currentLesson.id);
    if (index > 0) {
        return chapter.lessons[index - 1];
    }
    return null;
}

function getNextLesson(chapter, currentLesson) {
    const index = chapter.lessons.findIndex(l => l.id === currentLesson.id);
    if (index < chapter.lessons.length - 1) {
        return chapter.lessons[index + 1];
    }
    return null;
}

function handleQuizClick(quizId) {
    renderQuiz(quizId);
}

window.handleQuizClick = handleQuizClick;

function getDefaultContent(lesson) {
    return `
        <div class="lesson-section">
            <h2>Introduction</h2>
            <p class="mb-4">This lesson covers ${lesson.title}. Let's explore the concepts step by step.</p>
            
            <h2>Learning Objectives</h2>
            <ul class="mb-4">
                <li>Understand the core concepts</li>
                <li>Apply the knowledge through examples</li>
                <li>Practice with interactive exercises</li>
            </ul>
            
            <h2>Key Concepts</h2>
            <p class="mb-4">The main concepts in this lesson include...</p>
            
            <div class="note-box p-4 mb-4" style="background: var(--bg-secondary); border-left: 4px solid var(--primary);">
                <strong>Note:</strong> Pay attention to the examples and try to solve the practice problems.
            </div>
            
            <h2>Examples</h2>
            <p class="mb-4">Let's look at some examples to understand better...</p>
            
            <h2>Practice</h2>
            <p>Complete the exercises to reinforce your learning.</p>
        </div>
    `;
}
