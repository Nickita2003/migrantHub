/**
 * MigrantHub - Legal Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('⚖️ Legal page initializing...');
    
    try {
        initBookingModal();
        initFAQ();
        initLawyerSelection();
        initServiceBooking();
        console.log('✅ Legal page initialized successfully');
    } catch (e) {
        console.error('❌ Legal page initialization error:', e);
    }
});

// ===== BOOKING MODAL =====
function initBookingModal() {
    const modal = document.getElementById('booking-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    
    if (!modal) {
        console.warn('⚠️ Booking modal not found');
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
    
    // Confirm booking
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => processBooking());
    }
}

// Open Booking Modal
function openBookingModal(serviceName, price) {
    const modal = document.getElementById('booking-modal');
    const serviceNameEl = document.getElementById('modal-service-name');
    const serviceAmountEl = document.getElementById('modal-service-amount');
    
    if (!modal) return;
    
    if (serviceNameEl) serviceNameEl.textContent = serviceName;
    if (serviceAmountEl) {
        serviceAmountEl.textContent = price.toLocaleString('ru-RU') + ' ₽';
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Process Booking
function processBooking() {
    const confirmBtn = document.getElementById('modal-confirm');
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const datetimeInput = document.getElementById('booking-datetime');
    
    if (!confirmBtn) return;
    
    // Validation
    if (!nameInput?.value || !phoneInput?.value || !datetimeInput?.value) {
        showMessage(getText('error-fill-fields'), 'error');
        return;
    }
    
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('processing');
    confirmBtn.disabled = true;
    
    // Simulate booking
    setTimeout(() => {
        showMessage(getText('booking-success'), 'success');
        closeModal();
        
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;
        
        // Reset form
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (datetimeInput) datetimeInput.value = '';
        const descInput = document.getElementById('booking-description');
        if (descInput) descInput.value = '';
        
    }, 2000);
}

// FAQ Accordion
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = this.classList.contains('active');
            
            // Close all
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Open clicked if not active
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Lawyer Selection
function initLawyerSelection() {
    document.querySelectorAll('.btn-select-lawyer').forEach(btn => {
        btn.addEventListener('click', function() {
            const lawyer = this.getAttribute('data-lawyer');
            
            const lawyerNames = {
                'ivanov': getText('lawyer-1-name'),
                'smirnova': getText('lawyer-2-name'),
                'aliev': getText('lawyer-3-name'),
                'kozlova': getText('lawyer-4-name')
            };
            
            showMessage(getText('lawyer-selected').replace('{lawyer}', lawyerNames[lawyer] || lawyer), 'success');
        });
    });
}

// Service Booking
function initServiceBooking() {
    document.querySelectorAll('.btn-book-service').forEach(btn => {
        btn.addEventListener('click', function() {
            const service = this.getAttribute('data-service');
            const price = parseInt(this.getAttribute('data-price')) || 0;
            
            const serviceNames = {
                'chat': getText('service-chat-title'),
                'video': getText('service-video-title'),
                'documents': getText('service-documents-title'),
                'representation': getText('service-representation-title')
            };
            
            openBookingModal(serviceNames[service] || service, price);
        });
    });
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
window.Legal = {
    initBookingModal,
    openBookingModal,
    initFAQ,
    initLawyerSelection,
    initServiceBooking
};