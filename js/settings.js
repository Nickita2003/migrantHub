/**
 * MigrantHub - Settings Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('⚙️ Settings page initializing...');
    
    try {
        initAccountSettings();
        initNotificationSettings();
        initLanguageSettings();
        initPrivacySettings();
        initDeleteAccountModal();
        loadSettingsData();
        console.log('✅ Settings page initialized successfully');
    } catch (e) {
        console.error('❌ Settings page initialization error:', e);
    }
});

// ===== ACCOUNT SETTINGS =====
function initAccountSettings() {
    const accountForm = document.getElementById('account-settings-form');
    if (!accountForm) return;
    
    accountForm.addEventListener('submit', function(e) {
        e.preventDefault();
        changePassword();
    });
}

// Change Password
function changePassword() {
    const currentPassword = document.getElementById('current-password')?.value;
    const newPassword = document.getElementById('new-password')?.value;
    const confirmPassword = document.getElementById('confirm-password')?.value;
    
    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
        showMessage(getText('error-fill-passwords'), 'error');
        return;
    }
    
    if (newPassword.length < 8) {
        showMessage(getText('error-password-length'), 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showMessage(getText('error-passwords-match'), 'error');
        return;
    }
    
    // Simulate password change
    showMessage(getText('password-changed'), 'success');
    
    // Reset form
    if (document.getElementById('current-password')) document.getElementById('current-password').value = '';
    if (document.getElementById('new-password')) document.getElementById('new-password').value = '';
    if (document.getElementById('confirm-password')) document.getElementById('confirm-password').value = '';
}

// ===== NOTIFICATION SETTINGS =====
function initNotificationSettings() {
    const toggles = document.querySelectorAll('.notification-settings .toggle-switch input');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            saveNotificationSettings();
        });
    });
}

// Save Notification Settings
function saveNotificationSettings() {
    const settings = {
        email: document.getElementById('email-notifications')?.checked || false,
        sms: document.getElementById('sms-notifications')?.checked || false,
        push: document.getElementById('push-notifications')?.checked || false,
        job: document.getElementById('job-notifications')?.checked || false,
        housing: document.getElementById('housing-notifications')?.checked || false,
        newsletter: document.getElementById('newsletter-notifications')?.checked || false
    };
    
    localStorage.setItem('migranthub_notification_settings', JSON.stringify(settings));
    showMessage(getText('settings-saved'), 'success');
}

// ===== LANGUAGE SETTINGS =====
function initLanguageSettings() {
    const languageForm = document.getElementById('language-settings-form');
    if (!languageForm) return;
    
    languageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveLanguageSettings();
    });
}

// Save Language Settings
function saveLanguageSettings() {
    const language = document.getElementById('interface-language')?.value || 'ru';
    const timezone = document.getElementById('timezone')?.value || 'Europe/Moscow';
    const dateFormat = document.getElementById('date-format')?.value || 'DD.MM.YYYY';
    
    const settings = {
        language,
        timezone,
        dateFormat
    };
    
    localStorage.setItem('migranthub_language_settings', JSON.stringify(settings));
    
    // Update app language
    if (window.MigrantHub && window.MigrantHub.setLanguage) {
        window.MigrantHub.setLanguage(language);
    }
    
    showMessage(getText('settings-saved'), 'success');
}

// ===== PRIVACY SETTINGS =====
function initPrivacySettings() {
    // Auto-save on change
    const toggles = document.querySelectorAll('.privacy-settings .toggle-switch input');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            // Could auto-save here if desired
        });
    });
}

// Save Privacy Settings
function savePrivacySettings() {
    const settings = {
        profileVisible: document.getElementById('profile-visible')?.checked || false,
        phoneVisible: document.getElementById('phone-visible')?.checked || false,
        activityVisible: document.getElementById('activity-visible')?.checked || false,
        onlineStatus: document.getElementById('online-status')?.checked || false
    };
    
    localStorage.setItem('migranthub_privacy_settings', JSON.stringify(settings));
    showMessage(getText('settings-saved'), 'success');
}

// ===== DELETE ACCOUNT MODAL =====
function initDeleteAccountModal() {
    const modal = document.getElementById('delete-account-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm-delete');
    
    if (!modal) return;
    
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
    
    // Confirm delete
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => deleteAccount());
    }
}

// Open Delete Account Modal
function confirmDeleteAccount() {
    const modal = document.getElementById('delete-account-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('delete-account-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Delete Account
function deleteAccount() {
    const confirmBtn = document.getElementById('modal-confirm-delete');
    const confirmText = document.getElementById('delete-confirm-text');
    
    if (!confirmBtn) return;
    
    if (confirmText?.value !== 'УДАЛИТЬ') {
        showMessage(getText('error-delete-confirm'), 'error');
        return;
    }
    
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('deleting');
    confirmBtn.disabled = true;
    
    // Simulate account deletion
    setTimeout(() => {
        // Clear all data
        localStorage.clear();
        sessionStorage.clear();
        
        showMessage(getText('account-deleted'), 'success');
        
        // Redirect to login
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
    }, 2000);
}

// ===== LOAD SETTINGS DATA =====
function loadSettingsData() {
    // Load notification settings
    const notificationSettings = JSON.parse(localStorage.getItem('migranthub_notification_settings') || '{}');
    
    if (document.getElementById('email-notifications')) {
        document.getElementById('email-notifications').checked = notificationSettings.email !== false;
    }
    if (document.getElementById('sms-notifications')) {
        document.getElementById('sms-notifications').checked = notificationSettings.sms || false;
    }
    if (document.getElementById('push-notifications')) {
        document.getElementById('push-notifications').checked = notificationSettings.push !== false;
    }
    if (document.getElementById('job-notifications')) {
        document.getElementById('job-notifications').checked = notificationSettings.job !== false;
    }
    if (document.getElementById('housing-notifications')) {
        document.getElementById('housing-notifications').checked = notificationSettings.housing !== false;
    }
    if (document.getElementById('newsletter-notifications')) {
        document.getElementById('newsletter-notifications').checked = notificationSettings.newsletter || false;
    }
    
    // Load language settings
    const languageSettings = JSON.parse(localStorage.getItem('migranthub_language_settings') || '{}');
    
    if (document.getElementById('interface-language') && languageSettings.language) {
        document.getElementById('interface-language').value = languageSettings.language;
    }
    if (document.getElementById('timezone') && languageSettings.timezone) {
        document.getElementById('timezone').value = languageSettings.timezone;
    }
    if (document.getElementById('date-format') && languageSettings.dateFormat) {
        document.getElementById('date-format').value = languageSettings.dateFormat;
    }
    
    // Load privacy settings
    const privacySettings = JSON.parse(localStorage.getItem('migranthub_privacy_settings') || '{}');
    
    if (document.getElementById('profile-visible')) {
        document.getElementById('profile-visible').checked = privacySettings.profileVisible !== false;
    }
    if (document.getElementById('phone-visible')) {
        document.getElementById('phone-visible').checked = privacySettings.phoneVisible !== false;
    }
    if (document.getElementById('activity-visible')) {
        document.getElementById('activity-visible').checked = privacySettings.activityVisible || false;
    }
    if (document.getElementById('online-status')) {
        document.getElementById('online-status').checked = privacySettings.onlineStatus !== false;
    }
    
    console.log('✅ Settings data loaded');
}

// ===== UTILITY FUNCTIONS =====

// Logout All Devices
function logoutAllDevices() {
    if (!confirm(getText('confirm-logout-all'))) return;
    
    localStorage.removeItem('migranthub_user');
    sessionStorage.removeItem('migranthub_user');
    localStorage.removeItem('migranthub_remember');
    
    showMessage(getText('logged-out-all'), 'success');
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Clear Cache
function clearCache() {
    if (!confirm(getText('confirm-clear-cache'))) return;
    
    // Clear cache-related data
    const keysToRemove = [
        'migranthub_cache',
        'migranthub_temp_data'
    ];
    
    keysToRemove.forEach(key => localStorage.removeItem(key));
    
    showMessage(getText('cache-cleared'), 'success');
}

// Download Data
function downloadData() {
    showMessage(getText('data-preparing'), 'success');
    
    // Simulate data export
    setTimeout(() => {
        // In real app, would trigger download
        // const data = { /* user data */ };
        // downloadJSON(data, 'migranthub-data.json');
        
        showMessage(getText('data-downloaded'), 'success');
    }, 2000);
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

// Save All Settings
function saveAllSettings() {
    saveNotificationSettings();
    saveLanguageSettings();
    savePrivacySettings();
    showMessage(getText('all-settings-saved'), 'success');
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
    // Save all settings button
    const saveAllBtn = document.getElementById('save-settings-btn');
    if (saveAllBtn) {
        saveAllBtn.addEventListener('click', saveAllSettings);
    }
    
    // End session buttons
    document.querySelectorAll('.btn-end-session').forEach(btn => {
        btn.addEventListener('click', function() {
            showMessage(getText('session-ended'), 'success');
            this.closest('.session-item').remove();
        });
    });
});

// ===== EXPORT FOR OTHER MODULES =====
window.Settings = {
    initAccountSettings,
    initNotificationSettings,
    initLanguageSettings,
    initPrivacySettings,
    initDeleteAccountModal,
    loadSettingsData,
    saveAllSettings
};