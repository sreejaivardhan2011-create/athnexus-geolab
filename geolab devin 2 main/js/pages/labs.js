// GeoLab Labs Page
import { LABS, LAB_CATEGORIES } from '../data/labs.js';
import { renderContent } from '../ui.js';
import { debounce } from '../utils.js';

export function renderLabs() {
    const html = `
        <div class="labs-page animate-fadeIn">
            <h1 class="mb-6">Virtual Labs</h1>
            
            <!-- Search -->
            <div class="search-box mb-6">
                <input type="text" id="lab-search" class="search-input" placeholder="Search labs..." />
            </div>

            <!-- Categories -->
            <div class="categories-scroll mb-6">
                <div class="categories-list flex gap-2" style="overflow-x: auto; padding-bottom: 8px;">
                    <button class="btn btn-sm btn-primary category-btn active" data-category="All">All</button>
                    ${LAB_CATEGORIES.map(cat => `
                        <button class="btn btn-sm btn-secondary category-btn" data-category="${cat}">${cat}</button>
                    `).join('')}
                </div>
            </div>

            <!-- Featured Labs -->
            <section class="featured-labs mb-6">
                <h2 class="mb-4">Featured Labs</h2>
                <div class="featured-lab-card card">
                    <div class="flex items-center gap-4">
                        <div class="featured-lab-icon">🧪</div>
                        <div class="flex-1">
                            <h3>Geometry Lab</h3>
                            <p class="text-secondary">Create and explore geometric shapes interactively</p>
                        </div>
                        <button class="btn btn-primary" onclick="openLab('geometry-lab')">
                            Open Lab
                        </button>
                    </div>
                </div>
            </section>

            <!-- All Labs -->
            <section class="all-labs">
                <h2 class="mb-4">All Labs</h2>
                <div class="labs-grid grid grid-2" id="labs-container">
                    ${LABS.map(lab => renderLabCard(lab)).join('')}
                </div>
            </section>
        </div>
    `;

    renderContent(html);
    initLabInteractions();
}

function renderLabCard(lab) {
    return `
        <div class="card lab-card hover-lift" data-id="${lab.id}" data-category="${lab.category}">
            <div class="lab-header">
                <div class="lab-icon">${lab.icon}</div>
                <span class="lab-category badge badge-secondary">${lab.category}</span>
            </div>
            <h3 class="lab-name">${lab.name}</h3>
            <p class="lab-description text-secondary text-sm mb-3">${lab.description}</p>
            <div class="lab-features">
                ${lab.features.slice(0, 3).map(f => `<span class="lab-feature">✓ ${f}</span>`).join('')}
            </div>
            <div class="lab-classes mt-3">
                ${lab.class.map(c => `<span class="badge badge-secondary">Class ${c}</span>`).join(' ')}
            </div>
            <button class="btn btn-primary btn-sm mt-4 w-100" onclick="openLab('${lab.id}')">
                Open Lab
            </button>
        </div>
    `;
}

function initLabInteractions() {
    // Search
    const searchInput = document.getElementById('lab-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            const query = e.target.value.toLowerCase();
            document.querySelectorAll('.lab-card').forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(query) ? '' : 'none';
            });
        }, 300));
    }

    // Category filter
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => {
                b.classList.remove('active', 'btn-primary');
                b.classList.add('btn-secondary');
            });
            btn.classList.add('active', 'btn-primary');
            btn.classList.remove('btn-secondary');

            const category = btn.dataset.category;
            document.querySelectorAll('.lab-card').forEach(card => {
                if (category === 'All' || card.dataset.category === category) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function openLab(labId) {
    window.location.hash = `#lab/${labId}`;
}

// Make openLab available globally
window.openLab = openLab;
