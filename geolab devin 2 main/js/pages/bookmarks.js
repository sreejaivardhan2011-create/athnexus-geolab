// GeoLab Bookmarks Page
import Storage from '../storage.js';
import { renderContent } from '../ui.js';

export function renderBookmarks() {
    const bookmarks = Storage.getBookmarks();

    const html = `
        <div class="bookmarks-page animate-fadeIn">
            <h1 class="mb-6">Bookmarks</h1>
            
            ${bookmarks.length === 0 ? `
                <div class="empty-state card text-center p-8">
                    <div class="empty-icon mb-4">🔖</div>
                    <h3>No Bookmarks Yet</h3>
                    <p class="text-secondary mb-4">Start bookmarking lessons and formulas to access them quickly!</p>
                    <button class="btn btn-primary" onclick="window.location.hash = '#classes'">
                        Browse Content
                    </button>
                </div>
            ` : `
                <div class="bookmarks-list">
                    ${bookmarks.map((bookmark, index) => `
                        <div class="card bookmark-item hover-lift mb-3">
                            <div class="flex items-center gap-4">
                                <div class="bookmark-icon">🔖</div>
                                <div class="flex-1">
                                    <h3 class="bookmark-title">${bookmark.title}</h3>
                                    <p class="bookmark-type text-secondary text-sm">
                                        ${bookmark.type === 'lesson' ? '📖 Lesson' : bookmark.type === 'formula' ? '📐 Formula' : '📚 Content'}
                                    </p>
                                    <p class="bookmark-date text-muted text-xs">
                                        Added ${new Date(bookmark.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div class="bookmark-actions">
                                    <button class="btn btn-sm btn-secondary" onclick="goToBookmark('${bookmark.id}', '${bookmark.type}')">
                                        Open
                                    </button>
                                    <button class="btn btn-sm btn-danger" onclick="removeBookmark('${bookmark.id}', this)">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="bookmarks-actions mt-6">
                    <button class="btn btn-danger w-100" onclick="clearAllBookmarks()">
                        Clear All Bookmarks
                    </button>
                </div>
            `}
        </div>
    `;

    renderContent(html);
}

function goToBookmark(id, type) {
    if (type === 'lesson') {
        window.location.hash = `#lesson/${id}`;
    } else if (type === 'formula') {
        window.location.hash = '#formulas';
    }
}

function removeBookmark(id, button) {
    Storage.removeBookmark(id);
    const card = button.closest('.bookmark-item');
    card.style.opacity = '0';
    setTimeout(() => {
        card.remove();
        if (document.querySelectorAll('.bookmark-item').length === 0) {
            renderBookmarks();
        }
    }, 300);
    showToast('Bookmark removed', 'info');
}

function clearAllBookmarks() {
    if (confirm('Are you sure you want to clear all bookmarks?')) {
        Storage.setBookmarks([]);
        renderBookmarks();
        showToast('All bookmarks cleared', 'info');
    }
}

window.goToBookmark = goToBookmark;
window.removeBookmark = removeBookmark;
window.clearAllBookmarks = clearAllBookmarks;
