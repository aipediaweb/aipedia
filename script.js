// ============================================
// AI TOOLBOX - MAIN SCRIPT
// Handles all functionality: search, filter, navigation
// ============================================

let currentCategory = 'all';
let currentSearchQuery = '';

// ============================================
// PAGE NAVIGATION
// ============================================

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function goToHome() {
    showPage('homePage');
}

function goToTools() {
    showPage('toolsPage');
    renderTools();
}

function goToDetail(toolId) {
    const tool = tools.find(t => t.id === toolId);
    if (tool) {
        renderToolDetail(tool);
        showPage('detailPage');
    }
}

// ============================================
// CATEGORY FILTERING
// ============================================

function setCategory(category) {
    currentCategory = category;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Filter and render
    filterTools();
}

function filterByCategory(category) {
    currentCategory = category;
    goToTools();
}

// ============================================
// SEARCH & FILTER
// ============================================

function filterTools() {
    const searchInput = document.getElementById('searchInput');
    currentSearchQuery = searchInput.value.toLowerCase();
    
    renderTools();
}

function getFilteredTools() {
    let filtered = tools;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(tool => tool.category === currentCategory);
    }
    
    // Filter by search query — name only
    if (currentSearchQuery) {
        filtered = filtered.filter(tool =>
            tool.name.toLowerCase().includes(currentSearchQuery)
        );
    }
    
    return filtered;
}

// ============================================
// RENDER TOOLS GRID
// ============================================

function renderTools() {
    const filtered = getFilteredTools();
    const grid = document.getElementById('toolsGrid');
    const resultsCount = document.getElementById('resultsCount');
    
    // Update results count
    resultsCount.textContent = `${filtered.length} tool${filtered.length !== 1 ? 's' : ''} found`;
    
    // Clear grid
    grid.innerHTML = '';
    
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">🔍</div>
                <div class="empty-state-text">No tools found for "${currentSearchQuery || currentCategory}"</div>
            </div>
        `;
        return;
    }
    
    // Render tools
    filtered.forEach(tool => {
        const card = createToolCard(tool);
        grid.appendChild(card);
    });
}

function createToolCard(tool) {
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.onclick = () => goToDetail(tool.id);
    
    const tagsHtml = tool.tags.slice(0, 3).map(tag => 
        `<span class="tool-tag">${tag}</span>`
    ).join('');
    
    const freeText = tool.free ? '✓ Free tier' : 'Paid only';
    const pricingText = tool.paid !== 'Free' ? `from ${tool.paid}` : 'Free';
    
    card.innerHTML = `
        <div class="tool-header">
            <div class="tool-icon-name">
                <div class="tool-icon">${tool.icon}</div>
                <div class="tool-name-section">
                    <h3>${tool.name}</h3>
                    <div class="tool-type">${tool.type}</div>
                </div>
            </div>
            <div class="tool-meta">
                <div class="tool-rating">★ ${tool.rating}</div>
                <div class="tool-tier">Tier ${tool.tier}</div>
            </div>
        </div>
        
        <p class="tool-description">${tool.description}</p>
        
        <div class="tool-tags">
            ${tagsHtml}
        </div>
        
        <div class="tool-footer">
            <span class="tool-free-badge">${freeText}</span>
            <span class="tool-pricing">${pricingText}</span>
            <span class="tool-view-link">View Details →</span>
        </div>
    `;
    
    return card;
}

// ============================================
// RENDER TOOL DETAIL PAGE
// ============================================

function renderToolDetail(tool) {
    const content = document.getElementById('detailContent');
    
    // Build features list
    const featuresHtml = tool.features ? tool.features.map(feature => 
        `<li><span class="list-icon">✓</span><span>${feature}</span></li>`
    ).join('') : '';
    
    // Build disadvantages list
    const disadvantagesHtml = tool.disadvantages ? tool.disadvantages.map(dis => 
        `<li><span class="list-icon">✗</span><span>${dis}</span></li>`
    ).join('') : '';
    
    // Build pricing table
    let pricingHtml = '';
    if (tool.pricing && tool.pricing.length > 0) {
        const rows = tool.pricing.map(row => `
            <tr>
                <td>${row.plan}</td>
                <td>${row.price}</td>
                <td>${row.details || '—'}</td>
            </tr>
        `).join('');
        
        pricingHtml = `
            <div class="detail-section">
                <h2>Pricing</h2>
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th>Plan</th>
                            <th>Price</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows}
                    </tbody>
                </table>
            </div>
        `;
    }
    
    // Build tags
    const tagsHtml = tool.tags.map(tag => 
        `<span class="detail-tag">${tag}</span>`
    ).join('');
    
    // Build badges
    const freeText = tool.free ? '✓ Free tier available' : 'Paid only';
    const tierLabel = ['', 'Tier 1 — Best', 'Tier 2 — Great', 'Tier 3 — Specialized', 'Tier 4 — Free/Open'][tool.tier];
    
    content.innerHTML = `
        <div class="detail-hero">
            <div class="detail-icon">${tool.icon}</div>
            <div class="detail-header-info">
                <h1>${tool.name}</h1>
                <div class="detail-type">${tool.type}</div>
                <div class="detail-badges">
                    <div class="detail-badge">★ ${tool.rating}/10</div>
                    <div class="detail-badge">${tierLabel}</div>
                    <div class="detail-badge">${freeText}</div>
                </div>
                <a href="${tool.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    Visit Website
                </a>
            </div>
        </div>
        
        <div class="detail-section">
            <div class="detail-description">
                ${tool.fullDescription || tool.description}
            </div>
        </div>
        
        <div class="detail-section">
            <h2>Best For</h2>
            <div class="detail-description">
                ${tool.bestFor}
            </div>
        </div>
        
        <div class="detail-section">
            <h2>Key Features & Tags</h2>
            <div class="detail-tags">
                ${tagsHtml}
            </div>
        </div>
        
        ${tool.features ? `
            <div class="detail-section">
                <h2>Main Features</h2>
                <div class="detail-list">
                    <ul>
                        ${featuresHtml}
                    </ul>
                </div>
            </div>
        ` : ''}
        
        ${tool.disadvantages ? `
            <div class="detail-section">
                <h2>Disadvantages</h2>
                <div class="detail-list">
                    <ul>
                        ${disadvantagesHtml}
                    </ul>
                </div>
            </div>
        ` : ''}
        
        ${pricingHtml}
        
        <div class="detail-cta">
            <h3>Ready to try ${tool.name}?</h3>
            <p>Visit the official website to get started and explore all features.</p>
            <a href="${tool.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Visit ${tool.name}
            </a>
        </div>
    `;
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    renderTools();   // directly load tools
});