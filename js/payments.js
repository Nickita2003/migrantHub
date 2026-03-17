/**
 * MigrantHub - Payments Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('💳 Payments page initializing...');
    
    try {
        initPaymentModal();
        initPaymentMethods();
        initPlanButtons();
        initServiceButtons();
        loadPaymentData();
        console.log('✅ Payments page initialized successfully');
    } catch (e) {
        console.error('❌ Payments page initialization error:', e);
    }
});

// ===== PAYMENT MODAL =====
function initPaymentModal() {
    const modal = document.getElementById('payment-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    
    if (!modal) {
        console.warn('⚠️ Payment modal not found');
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
    
    // Confirm payment
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => processPayment());
    }
}

// Open Payment Modal
function openPaymentModal(serviceName, price) {
    const modal = document.getElementById('payment-modal');
    const serviceNameEl = document.getElementById('modal-service-name');
    const serviceAmountEl = document.getElementById('modal-service-amount');
    
    if (!modal) return;
    
    if (serviceNameEl) serviceNameEl.textContent = serviceName;
    if (serviceAmountEl) {
        serviceAmountEl.textContent = price === 0 ? getText('price-free') : price.toLocaleString('ru-RU') + ' ₽';
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('payment-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Process Payment
function processPayment() {
    const confirmBtn = document.getElementById('modal-confirm');
    const selectedMethod = document.querySelector('input[name="payment-method"]:checked');
    
    if (!confirmBtn) return;
    
    if (!selectedMethod) {
        showMessage(getText('error-select-payment'), 'error');
        return;
    }
    
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('processing');
    confirmBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        showMessage(getText('payment-success'), 'success');
        closeModal();
        
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;
        
        // Update stats
        updatePaymentStats();
        
    }, 2000);
}

// Payment Methods Selection
function initPaymentMethods() {
    document.querySelectorAll('.payment-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.payment-option input').forEach(input => {
                input.checked = false;
            });
            this.querySelector('input').checked = true;
        });
    });
}

// Plan Buttons
function initPlanButtons() {
    document.querySelectorAll('.btn-buy-plan').forEach(btn => {
        btn.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            const price = parseInt(this.getAttribute('data-price')) || 0;
            
            const planNames = {
                'quick_start': getText('plan-quick-title'),
                'settle_city': getText('plan-settle-title'),
                'premium_monthly': getText('plan-premium-title')
            };
            
            openPaymentModal(planNames[plan] || plan, price);
        });
    });
}

// Service Buttons
function initServiceButtons() {
    document.querySelectorAll('.btn-buy-service').forEach(btn => {
        btn.addEventListener('click', function() {
            const service = this.getAttribute('data-service');
            const price = parseInt(this.getAttribute('data-price')) || 0;
            
            const serviceNames = {
                'patent': getText('service-patent-title'),
                'course_a1': getText('service-course-title'),
                'lawyer_consult': getText('service-lawyer-title'),
                'video_consult': getText('service-video-title')
            };
            
            openPaymentModal(serviceNames[service] || service, price);
        });
    });
}

// Load Payment Data
function loadPaymentData() {
    // Load saved payments from localStorage
    const savedPayments = JSON.parse(localStorage.getItem('migranthub_payments') || '[]');
    
    // Update stats
    const totalSpent = savedPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const purchaseCount = savedPayments.length;
    
    // Update sidebar stats
    const statPurchases = document.getElementById('stat-purchases');
    const statSpent = document.getElementById('stat-spent');
    
    if (statPurchases) statPurchases.textContent = purchaseCount;
    if (statSpent) statSpent.textContent = totalSpent.toLocaleString('ru-RU') + ' ₽';
    
    // Update billing info
    const billingCards = document.querySelectorAll('.billing-card');
    if (billingCards[0]) {
        billingCards[0].querySelector('.balance-amount').textContent = totalSpent.toLocaleString('ru-RU') + ' ₽';
    }
    
    if (billingCards[1]) {
        const activeSubscriptions = savedPayments.filter(p => p.type === 'subscription').length;
        billingCards[1].querySelector('.balance-amount').textContent = activeSubscriptions;
        
        if (activeSubscriptions > 0) {
            billingCards[1].querySelector('p').textContent = activeSubscriptions + ' ' + getText('active-subscriptions-text');
        }
    }
    
    console.log('✅ Payment data loaded');
}

// Update Payment Stats
function updatePaymentStats() {
    const statPurchases = document.getElementById('stat-purchases');
    const statSpent = document.getElementById('stat-spent');
    
    if (statPurchases) {
        const current = parseInt(statPurchases.textContent) || 0;
        statPurchases.textContent = current + 1;
    }
    
    // In real app, would recalculate total
    if (statSpent) {
        const currentText = statSpent.textContent.replace(' ₽', '').replace(/\s/g, '');
        const current = parseInt(currentText) || 0;
        statSpent.textContent = (current + 1000).toLocaleString('ru-RU') + ' ₽';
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
window.Payments = {
    initPaymentModal,
    openPaymentModal,
    initPaymentMethods,
    initPlanButtons,
    initServiceButtons,
    loadPaymentData
};