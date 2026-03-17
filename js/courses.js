/**
 * MigrantHub - Courses Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📚 Courses page initializing...');
    
    try {
        initEnrollmentModal();
        initLevelFilter();
        initEnrollButtons();
        loadCoursesData();
        console.log('✅ Courses page initialized successfully');
    } catch (e) {
        console.error('❌ Courses page initialization error:', e);
    }
});

// ===== ENROLLMENT MODAL =====
function initEnrollmentModal() {
    const modal = document.getElementById('enrollment-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    
    if (!modal) {
        console.warn('⚠️ Enrollment modal not found');
        return;
    }
    
    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeModal());
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeModal());
    }
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Confirm enrollment
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => processEnrollment());
    }
}

// Open Enrollment Modal for Course
function openEnrollmentModal(courseName, level, price) {
    const modal = document.getElementById('enrollment-modal');
    const courseNameEl = document.getElementById('modal-course-name');
    const courseLevelEl = document.getElementById('modal-course-level');
    const courseAmountEl = document.getElementById('modal-course-amount');
    
    if (!modal) return;
    
    if (courseNameEl) courseNameEl.textContent = courseName;
    if (courseLevelEl) courseLevelEl.textContent = level;
    if (courseAmountEl) {
        courseAmountEl.textContent = price === 0 ? getText('price-free') : price.toLocaleString('ru-RU') + ' ₽';
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('enrollment-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Process Enrollment
function processEnrollment() {
    const confirmBtn = document.getElementById('modal-confirm');
    const nameInput = document.getElementById('student-name');
    const emailInput = document.getElementById('student-email');
    const phoneInput = document.getElementById('student-phone');
    
    if (!confirmBtn) return;
    
    // Validation
    if (!nameInput?.value || !emailInput?.value || !phoneInput?.value) {
        showMessage(getText('error-fill-fields'), 'error');
        return;
    }
    
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('processing');
    confirmBtn.disabled = true;
    
    // Simulate enrollment
    setTimeout(() => {
        showMessage(getText('enrollment-success'), 'success');
        closeModal();
        
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;
        
        // Reset form
        if (nameInput) nameInput.value = '';
        if (emailInput) emailInput.value = '';
        if (phoneInput) phoneInput.value = '';
        
        // Update stats
        updateCoursesStats();
        
    }, 2000);
}

// Level Filter
function initLevelFilter() {
    const levelFilter = document.getElementById('level-filter');
    if (!levelFilter) return;
    
    levelFilter.addEventListener('change', function() {
        const level = this.value;
        filterCourses(level);
    });
}

// Filter Courses by Level
function filterCourses(level) {
    const courseCards = document.querySelectorAll('.level-card');
    
    courseCards.forEach(card => {
        const cardId = card.id.replace('course-', '');
        
        if (level === 'all' || cardId === level) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.6s ease both';
        } else {
            card.style.display = 'none';
        }
    });
    
    showMessage(getText('filter-applied'), 'success');
}

// Enroll Buttons
function initEnrollButtons() {
    // Course enroll buttons
    document.querySelectorAll('.btn-enroll').forEach(btn => {
        btn.addEventListener('click', function() {
            const level = this.getAttribute('data-level');
            const price = parseInt(this.getAttribute('data-price')) || 0;
            
            const levelNames = {
                'a1': getText('level-a1-title'),
                'a2': getText('level-a2-title'),
                'b1': getText('level-b1-title'),
                'b2': getText('level-b2-title')
            };
            
            openEnrollmentModal(levelNames[level] || level, getText('level-' + level), price);
        });
    });
    
    // Exam enroll buttons
    document.querySelectorAll('.btn-enroll-exam').forEach(btn => {
        btn.addEventListener('click', function() {
            const exam = this.getAttribute('data-exam');
            const price = parseInt(this.getAttribute('data-price')) || 0;
            
            const examNames = {
                'patent': getText('exam-patent-title'),
                'rvp': getText('exam-rvp-title'),
                'vnzh': getText('exam-vnzh-title')
            };
            
            openEnrollmentModal(examNames[exam] || exam, getText('exam-prep-title'), price);
        });
    });
}

// Load Courses Data
function loadCoursesData() {
    // Load saved courses from localStorage
    const savedCourses = JSON.parse(localStorage.getItem('migranthub_courses') || '[]');
    
    if (savedCourses.length > 0) {
        // Update progress cards
        const progressCards = document.querySelectorAll('.progress-card');
        if (progressCards[0]) {
            progressCards[0].querySelector('p').textContent = savedCourses.length + ' ' + getText('active-courses-text');
        }
        
        // Calculate average progress
        const totalProgress = savedCourses.reduce((sum, c) => sum + (c.progress || 0), 0);
        const avgProgress = Math.round(totalProgress / savedCourses.length);
        
        if (progressCards[1]) {
            progressCards[1].querySelector('p').textContent = savedCourses.length + ' ' + getText('certificates-text');
        }
        
        if (progressCards[2]) {
            const totalHours = savedCourses.reduce((sum, c) => sum + (c.hours || 0), 0);
            progressCards[2].querySelector('p').textContent = totalHours + ' ' + getText('hours-text');
        }
        
        // Update sidebar stats
        const statNums = document.querySelectorAll('.profile-stat .stat-num');
        if (statNums[0]) statNums[0].textContent = savedCourses.length;
        if (statNums[1]) statNums[1].textContent = avgProgress + '%';
    }
}

// Update Courses Stats
function updateCoursesStats() {
    const statNums = document.querySelectorAll('.profile-stat .stat-num');
    if (statNums[0]) {
        const current = parseInt(statNums[0].textContent) || 0;
        statNums[0].textContent = current + 1;
    }
}

// Get Text by Key
function getText(key) {
    const lang = localStorage.getItem('migranthub_lang') || 'ru';
    const t = window.MigrantHub?.translations?.[lang] || window.MigrantHub?.translations?.ru || {};
    return t[key] || key;
}

// Show Message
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

// Export for Other Modules
window.Courses = {
    initEnrollmentModal,
    openEnrollmentModal,
    initLevelFilter,
    initEnrollButtons,
    loadCoursesData
};