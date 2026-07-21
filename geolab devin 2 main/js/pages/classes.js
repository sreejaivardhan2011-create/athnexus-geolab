// GeoLab Classes Page
import Storage from '../storage.js';
import { CURRICULUM } from '../data/curriculum.js';
import { CURRICULUM_8_9_10 } from '../data/curriculum8-10.js';
import { renderContent } from '../ui.js';

export function renderClasses(selectedClassId = null) {
    const allClasses = {
        ...CURRICULUM,
        ...CURRICULUM_8_9_10
    };

    const classKeys = Object.keys(allClasses).sort((a, b) => {
        return allClasses[a].class - allClasses[b].class;
    });

    let html = `
        <div class="classes-page animate-fadeIn">
            <h1 class="mb-6">Select Class</h1>
            
            <div class="classes-grid grid grid-2 stagger-children">
                ${classKeys.map(key => {
                    const classData = allClasses[key];
                    const isSelected = selectedClassId && classData.class === parseInt(selectedClassId);
                    return `
                        <div class="card class-card ${isSelected ? 'selected' : ''} hover-lift cursor-pointer" 
                             onclick="window.location.hash = '#class-${classData.class}'">
                            <div class="class-header">
                                <div class="class-icon">📖</div>
                                <div class="class-number">Class ${classData.class}</div>
                            </div>
                            <div class="class-stats">
                                <span>${classData.chapters.length} Chapters</span>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    // If a specific class is selected, show its chapters
    if (selectedClassId) {
        const classData = Object.values(allClasses).find(c => c.class === parseInt(selectedClassId));
        if (classData) {
            html = `
                <div class="class-detail-page animate-fadeIn">
                    <button class="btn btn-secondary mb-4" onclick="window.location.hash = '#classes'">
                        ← Back to Classes
                    </button>
                    
                    <h1 class="mb-2">Class ${classData.class}</h1>
                    <p class="text-secondary mb-6">${classData.chapters.length} Chapters</p>
                    
                    <div class="chapters-grid stagger-children">
                        ${classData.chapters.map((chapter, index) => {
                            const progress = Storage.getLessonProgress(classData.class, chapter.id, 'overview');
                            const completion = progress?.completion || 0;
                            return `
                                <div class="card chapter-card hover-lift cursor-pointer animate-fadeIn" 
                                     style="animation-delay: ${index * 0.05}s"
                                     onclick="window.location.hash = '#chapter/${chapter.id}'">
                                    <div class="chapter-header">
                                        <div class="chapter-icon">${chapter.icon}</div>
                                        <div class="chapter-number">Chapter ${chapter.number}</div>
                                    </div>
                                    <h3 class="chapter-title">${chapter.title}</h3>
                                    <p class="chapter-description text-secondary text-sm mb-3">${chapter.description}</p>
                                    <div class="chapter-footer">
                                        <span class="chapter-lessons">${chapter.lessons.length} Lessons</span>
                                        ${completion > 0 ? `
                                            <div class="chapter-progress">
                                                <div class="progress-bar" style="height: 4px;">
                                                    <div class="progress-fill" style="width: ${completion}%"></div>
                                                </div>
                                                <span class="progress-text text-xs">${Math.round(completion)}%</span>
                                            </div>
                                        ` : ''}
                                    </div>
                                    ${chapter.lab ? `
                                        <div class="chapter-lab-badge">
                                            <span>🧪 Lab Available</span>
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
    }

    renderContent(html);
}
