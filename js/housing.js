/**
 * MigrantHub - Housing Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🏠 Housing page initializing...');
    
    try {
        initHousingFilters();
        initViewToggle();
        initHousingActions();
        initPagination();
        initSortHousing();
        loadHousingData();
        console.log('✅ Housing page initialized successfully');
    } catch (e) {
        console.error('❌ Housing page initialization error:', e);
    }
});

// ===== HOUSING FILTERS =====
function initHousingFilters() {
    const filterForm = document.getElementById('housing-filters');
    if (!filterForm) {
        console.warn('⚠️ Housing filters form not found');
        return;
    }
    
    filterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get filter values
        const filters = {
            search: document.querySelector('.search-wrapper input')?.value || '',
            city: document.getElementById('filter-city')?.value || '',
            type: document.getElementById('filter-type')?.value || '',
            priceFrom: document.getElementById('price-from')?.value || '',
            priceTo: document.getElementById('price-to')?.value || '',
            roommates: document.getElementById('filter-roommates')?.value || '',
            amenities: Array.from(document.querySelectorAll('input[name="amenity"]:checked')).map(cb => cb.value)
        };
        
        console.log('🔍 Applying housing filters:', filters);
        
        // Show loading state
        const submitBtn = filterForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('searching');
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Update housing count (simulated)
                const housingCount = document.getElementById('housing-count');
                if (housingCount) {
                    const randomCount = Math.floor(Math.random() * 80) + 40;
                    housingCount.textContent = randomCount;
                }
                
                // Update active filters
                updateActiveFilters(filters);
                
                showMessage(getText('filters-applied'), 'success');
            }, 1000);
        }
    });
    
    // Reset filters
    filterForm.addEventListener('reset', function() {
        setTimeout(() => {
            const activeFilters = document.getElementById('active-filters');
            if (activeFilters) {
                activeFilters.innerHTML = '';
            }
            showMessage(getText('filters-reset'), 'success');
        }, 100);
    });
}

// ===== UPDATE ACTIVE FILTERS =====
function updateActiveFilters(filters) {
    const activeFilters = document.getElementById('active-filters');
    if (!activeFilters) return;
    
    activeFilters.innerHTML = '';
    
    if (filters.city) {
        const cityNames = {
            'moscow': getText('option-moscow'),
            'spb': getText('option-spb'),
            'kazan': getText('option-kazan'),
            'ekb': getText('option-ekb'),
            'novosib': getText('option-novosib')
        };
        addFilterTag(activeFilters, cityNames[filters.city] || filters.city, 'city');
    }
    
    if (filters.type) {
        const typeNames = {
            'room': getText('option-room'),
            'apartment': getText('option-apartment'),
            'hostel': getText('option-hostel'),
            'dormitory': getText('option-dormitory'),
            'bed': getText('option-bed')
        };
        addFilterTag(activeFilters, typeNames[filters.type] || filters.type, 'type');
    }
    
    if (filters.priceFrom || filters.priceTo) {
        const priceText = (filters.priceFrom || '0') + ' - ' + (filters.priceTo || '∞') + ' ₽';
        addFilterTag(activeFilters, priceText, 'price');
    }
    
    filters.amenities.forEach(amenity => {
        addFilterTag(activeFilters, getText('amenity-' + amenity), 'amenity');
    });
}

// ===== ADD FILTER TAG =====
function addFilterTag(container, text, type) {
    const tag = document.createElement('span');
    tag.className = 'filter-tag';
    tag.innerHTML = `
        ${text}
        <button class="filter-remove" data-type="${type}">
            <i class="fas fa-times"></i>
        </button>
    `;
    container.appendChild(tag);
    
    // Add remove functionality
    tag.querySelector('.filter-remove').addEventListener('click', function() {
        tag.remove();
        showMessage(getText('filter-removed'), 'success');
    });
}

// ===== VIEW TOGGLE =====
function initViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const housingGrid = document.getElementById('housing-container');
    
    if (!viewBtns || !housingGrid) {
        console.warn('⚠️ View toggle elements not found');
        return;
    }
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (view === 'list') {
                housingGrid.classList.add('list-view');
            } else {
                housingGrid.classList.remove('list-view');
            }
            
            showMessage(getText('view-changed'), 'success');
        });
    });
}

// ===== HOUSING ACTIONS =====
function initHousingActions() {
    // Contact buttons
    document.querySelectorAll('.btn-contact').forEach(btn => {
        btn.addEventListener('click', function() {
            const housingCard = this.closest('.housing-card');
            const housingTitle = housingCard?.querySelector('.housing-title')?.textContent || getText('housing-default');
            
            // Change button state
            this.innerHTML = '<i class="fas fa-check"></i> ' + getText('btn-contacted');
            this.disabled = true;
            
            showMessage(getText('contact-sent').replace('{housing}', housingTitle), 'success');
        });
    });
    
    // Save buttons
    document.querySelectorAll('.btn-save').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const housingCard = this.closest('.housing-card');
            const housingTitle = housingCard?.querySelector('.housing-title')?.textContent || getText('housing-default');
            
            if (icon.style.color === 'rgb(239, 68, 68)' || icon.style.color === '#ef4444') {
                icon.style.color = '';
                showMessage(getText('housing-unsaved').replace('{housing}', housingTitle), 'success');
            } else {
                icon.style.color = '#ef4444';
                showMessage(getText('housing-saved').replace('{housing}', housingTitle), 'success');
            }
        });
    });
}

// ===== PAGINATION =====
function initPagination() {
    const pageBtns = document.querySelectorAll('.page-btn');
    
    pageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('active')) return;
            
            pageBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            showMessage(getText('page-loaded'), 'success');
        });
    });
}

// ===== SORT HOUSING =====
function initSortHousing() {
    const sortSelect = document.getElementById('sort-housing');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        console.log('📊 Sorting housing by:', sortValue);
        
        // Show loading state
        const housingContainer = document.getElementById('housing-container');
        if (housingContainer) {
            housingContainer.style.opacity = '0.5';
            
            setTimeout(() => {
                housingContainer.style.opacity = '1';
                showMessage(getText('housing-sorted'), 'success');
            }, 500);
        }
    });
}

// ===== LOAD HOUSING DATA =====
function loadHousingData() {
    // Load saved housing from localStorage
    const savedHousing = JSON.parse(localStorage.getItem('migranthub_saved_housing') || '[]');
    
    // Mark saved housing
    savedHousing.forEach(housingId => {
        const housingCard = document.querySelector(`[data-housing-id="${housingId}"]`);
        if (housingCard) {
            const saveBtn = housingCard.querySelector('.btn-save i');
            if (saveBtn) {
                saveBtn.style.color = '#ef4444';
            }
        }
    });
    
    console.log('✅ Housing data loaded');
}

// ===== GET TEXT BY KEY =====
function getText(key) {
    const lang = localStorage.getItem('migranthub_lang') || 'ru';
    const t = window.MigrantHub?.translations?.[lang] || window.MigrantHub?.translations?.ru || {};
    return t[key] || key;
}

// ===== SHOW MESSAGE =====
function showMessage(message, type = 'success') {
    const messageEl = document.createElement('div');
    messageEl.className = `toast-message toast-${type}`;
    messageEl.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageEl.remove(), 300);
    }, 3000);
}

// ===== EXPORT FOR OTHER MODULES =====
window.Housing = {
    initHousingFilters,
    initViewToggle,
    initHousingActions,
    loadHousingData
};