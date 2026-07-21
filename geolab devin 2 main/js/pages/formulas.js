// GeoLab Formulas Page
import { FORMULAS, FORMULA_CATEGORIES } from '../data/formulas.js';
import Storage from '../storage.js';
import { renderContent } from '../ui.js';
import { debounce } from '../utils.js';

export function renderFormulas() {
    const history = Storage.getFormulaHistory();
    const selectedCategory = 'All';

    const html = `
        <div class="formulas-page animate-fadeIn">
            <h1 class="mb-6">Formula Board</h1>
            
            <!-- Search -->
            <div class="search-box mb-6">
                <input type="text" id="formula-search" class="search-input" placeholder="Search formulas..." />
            </div>

            <!-- Categories -->
            <div class="categories-scroll mb-6">
                <div class="categories-list flex gap-2" style="overflow-x: auto; padding-bottom: 8px;">
                    <button class="btn btn-sm btn-primary category-btn active" data-category="All">All</button>
                    ${FORMULA_CATEGORIES.map(cat => `
                        <button class="btn btn-sm btn-secondary category-btn" data-category="${cat}">${cat}</button>
                    `).join('')}
                </div>
            </div>

            <!-- Formula of the Day -->
            <section class="formula-of-day mb-6">
                <h2 class="mb-4">Formula of the Day</h2>
                ${renderFormulaCard(FORMULAS[Math.floor(Math.random() * FORMULAS.length)], true)}
            </section>

            <!-- Recently Viewed -->
            ${history.length > 0 ? `
            <section class="recent-formulas mb-6">
                <h2 class="mb-4">Recently Viewed</h2>
                <div class="formulas-grid grid grid-2">
                    ${history.slice(0, 4).map(id => {
                        const formula = FORMULAS.find(f => f.id === id);
                        return formula ? renderFormulaCard(formula) : '';
                    }).join('')}
                </div>
            </section>
            ` : ''}

            <!-- All Formulas -->
            <section class="all-formulas">
                <h2 class="mb-4">All Formulas</h2>
                <div class="formulas-grid grid grid-2" id="formulas-container">
                    ${FORMULAS.map(formula => renderFormulaCard(formula)).join('')}
                </div>
            </section>
        </div>
    `;

    renderContent(html);
    initFormulaInteractions();
}

function renderFormulaCard(formula, isFeatured = false) {
    return `
        <div class="card formula-card ${isFeatured ? 'featured' : ''} hover-lift" data-id="${formula.id}" data-category="${formula.category}">
            ${isFeatured ? '<div class="featured-badge">⭐ Formula of the Day</div>' : ''}
            <div class="formula-header">
                <span class="formula-category">${formula.category}</span>
                <button class="bookmark-btn" onclick="event.stopPropagation(); bookmarkFormula('${formula.id}')">
                    🔖
                </button>
            </div>
            <h3 class="formula-name">${formula.name}</h3>
            <div class="formula-expression">${formula.formula}</div>
            <p class="formula-description text-secondary text-sm mb-3">${formula.description}</p>
            ${formula.example ? `
                <div class="formula-example">
                    <strong>Example:</strong> ${formula.example}
                </div>
            ` : ''}
            <div class="formula-classes">
                ${formula.class.map(c => `<span class="badge badge-secondary">Class ${c}</span>`).join(' ')}
            </div>
        </div>
    `;
}

function initFormulaInteractions() {
    // Search
    const searchInput = document.getElementById('formula-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            const query = e.target.value.toLowerCase();
            document.querySelectorAll('.formula-card').forEach(card => {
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
            document.querySelectorAll('.formula-card').forEach(card => {
                if (category === 'All' || card.dataset.category === category) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Formula card click
    document.querySelectorAll('.formula-card').forEach(card => {
        card.addEventListener('click', () => {
            const formulaId = card.dataset.id;
            Storage.addFormulaToHistory(formulaId);
            showFormulaDetail(formulaId);
        });
    });
}

function showFormulaDetail(formulaId) {
    const formula = FORMULAS.find(f => f.id === formulaId);
    if (!formula) return;

    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content formula-modal">
            <div class="modal-header">
                <h2>${formula.name}</h2>
                <button class="icon-btn close-modal">✕</button>
            </div>
            <div class="formula-detail-content">
                <div class="formula-detail-category badge badge-primary mb-4">${formula.category}</div>
                <div class="formula-detail-expression card mb-4">
                    <code>${formula.formula}</code>
                </div>
                <p class="mb-4">${formula.description}</p>
                ${formula.example ? `
                    <div class="formula-detail-example card mb-4">
                        <h4>Example</h4>
                        <p>${formula.example}</p>
                    </div>
                ` : ''}
                <div class="formula-detail-classes">
                    <strong>Applicable for:</strong>
                    ${formula.class.map(c => `<span class="badge badge-secondary">Class ${c}</span>`).join(' ')}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function bookmarkFormula(formulaId) {
    const formula = FORMULAS.find(f => f.id === formulaId);
    if (formula) {
        Storage.addBookmark({
            id: formulaId,
            title: formula.name,
            type: 'formula'
        });
        showToast('Formula bookmarked! 🔖', 'success');
    }
}
