/**
 * MigrantHub - Jobs Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('💼 Jobs page initializing...');
    
    try {
        initJobFilters();
        initViewToggle();
        initJobActions();
        initPagination();
        initSortJobs();
        loadJobsData();
        console.log('✅ Jobs page initialized successfully');
    } catch (e) {
        console.error('❌ Jobs page initialization error:', e);
    }
});

// ===== JOB FILTERS =====
function initJobFilters() {
    const filterForm = document.getElementById('job-filters');
    if (!filterForm) {
        console.warn('⚠️ Job filters form not found');
        return;
    }
    
    filterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get filter values
        const filters = {
            search: document.querySelector('.search-wrapper input')?.value || '',
            city: document.getElementById('filter-city')?.value || '',
            salary: document.getElementById('filter-salary')?.value || '',
            industries: Array.from(document.querySelectorAll('input[name="industry"]:checked')).map(cb => cb.value),
            housing: Array.from(document.querySelectorAll('input[name="housing"]:checked')).map(cb => cb.value)
        };
        
        console.log('🔍 Applying filters:', filters);
        
        // Show loading state
        const submitBtn = filterForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Поиск...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Update jobs count (simulated)
                const jobsCount = document.getElementById('jobs-count');
                if (jobsCount) {
                    const randomCount = Math.floor(Math.random() * 100) + 50;
                    jobsCount.textContent = randomCount;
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
    
    if (filters.salary) {
        const salaryNames = {
            '30000': getText('option-30k'),
            '50000': getText('option-50k'),
            '80000': getText('option-80k'),
            '100000': getText('option-100k')
        };
        addFilterTag(activeFilters, salaryNames[filters.salary] || filters.salary, 'salary');
    }
    
    filters.industries.forEach(industry => {
        addFilterTag(activeFilters, getText('industry-' + industry), 'industry');
    });
    
    filters.housing.forEach(condition => {
        addFilterTag(activeFilters, getText('condition-' + condition), 'housing');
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
    const jobsGrid = document.getElementById('jobs-container');
    
    if (!viewBtns || !jobsGrid) {
        console.warn('⚠️ View toggle elements not found');
        return;
    }
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (view === 'list') {
                jobsGrid.classList.add('list-view');
            } else {
                jobsGrid.classList.remove('list-view');
            }
            
            showMessage(getText('view-changed'), 'success');
        });
    });
}

// ===== JOB ACTIONS =====
function initJobActions() {
    // Apply buttons
    document.querySelectorAll('.btn-apply').forEach(btn => {
        btn.addEventListener('click', function() {
            const jobCard = this.closest('.job-card');
            const jobTitle = jobCard?.querySelector('.job-title')?.textContent || getText('job-default');
            
            // Change button state
            this.innerHTML = '<i class="fas fa-check"></i> ' + getText('btn-applied');
            this.disabled = true;
            
            // Update stats
            const statElement = document.getElementById('stat-job-applications');
            if (statElement) {
                const current = parseInt(statElement.textContent) || 0;
                statElement.textContent = current + 1;
            }
            
            showMessage(getText('application-sent').replace('{job}', jobTitle), 'success');
        });
    });
    
    // Save buttons
    document.querySelectorAll('.btn-save').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const jobCard = this.closest('.job-card');
            const jobTitle = jobCard?.querySelector('.job-title')?.textContent || getText('job-default');
            
            if (icon.classList.contains('fa-bookmark')) {
                icon.classList.remove('fa-bookmark');
                icon.classList.add('fa-bookmark');
                icon.style.color = '#f59e0b';
                showMessage(getText('job-saved').replace('{job}', jobTitle), 'success');
            } else {
                icon.classList.remove('fa-bookmark');
                icon.classList.add('fa-bookmark');
                icon.style.color = '';
                showMessage(getText('job-unsaved').replace('{job}', jobTitle), 'success');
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

// ===== SORT JOBS =====
function initSortJobs() {
    const sortSelect = document.getElementById('sort-jobs');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        console.log('📊 Sorting jobs by:', sortValue);
        
        // Show loading state
        const jobsContainer = document.getElementById('jobs-container');
        if (jobsContainer) {
            jobsContainer.style.opacity = '0.5';
            
            setTimeout(() => {
                jobsContainer.style.opacity = '1';
                showMessage(getText('jobs-sorted'), 'success');
            }, 500);
        }
    });
}

// ===== LOAD JOBS DATA =====
function loadJobsData() {
    // Load saved jobs from localStorage
    const savedJobs = JSON.parse(localStorage.getItem('migranthub_saved_jobs') || '[]');
    
    // Mark saved jobs
    savedJobs.forEach(jobId => {
        const jobCard = document.querySelector(`[data-job-id="${jobId}"]`);
        if (jobCard) {
            const saveBtn = jobCard.querySelector('.btn-save i');
            if (saveBtn) {
                saveBtn.style.color = '#f59e0b';
            }
        }
    });
    
    console.log('✅ Jobs data loaded');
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
window.Jobs = {
    initJobFilters,
    initViewToggle,
    initJobActions,
    loadJobsData
};