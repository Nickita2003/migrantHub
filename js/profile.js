/**
 * MigrantHub - Profile Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('👤 Profile page initializing...');
    
    try {
        initProfileForm();
        initDocumentUpload();
        initProfileStats();
        loadProfileData();
        console.log('✅ Profile page initialized successfully');
    } catch (e) {
        console.error('❌ Profile page initialization error:', e);
    }
});

// ===== PROFILE FORM =====
function initProfileForm() {
    const profileForm = document.getElementById('profile-form');
    const saveBtn = document.getElementById('save-profile-btn');
    
    if (!profileForm || !saveBtn) {
        console.warn('⚠️ Profile form elements not found');
        return;
    }
    
    saveBtn.addEventListener('click', function(e) {
        e.preventDefault();
        saveProfile();
    });
}

// Save Profile
function saveProfile() {
    const saveBtn = document.getElementById('save-profile-btn');
    
    // Get form data
    const profileData = {
        lastName: document.getElementById('last-name')?.value || '',
        firstName: document.getElementById('first-name')?.value || '',
        middleName: document.getElementById('middle-name')?.value || '',
        birthDate: document.getElementById('birth-date')?.value || '',
        citizenship: document.getElementById('citizenship')?.value || '',
        gender: document.getElementById('gender')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        email: document.getElementById('email')?.value || '',
        city: document.getElementById('city')?.value || '',
        bio: document.getElementById('bio')?.value || ''
    };
    
    // Validation
    if (!profileData.lastName || !profileData.firstName || !profileData.citizenship || !profileData.city) {
        showMessage(getText('error-fill-required'), 'error');
        return;
    }
    
    if (saveBtn) {
        const originalText = saveBtn.innerHTML;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('saving');
        saveBtn.disabled = true;
        
        // Simulate save
        setTimeout(() => {
            // Save to localStorage
            localStorage.setItem('migranthub_profile', JSON.stringify(profileData));
            
            showMessage(getText('profile-saved'), 'success');
            
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;
            
            // Update header name
            const headerName = document.getElementById('header-user-name');
            const profileName = document.getElementById('profile-name');
            const fullName = `${profileData.firstName} ${profileData.lastName}`;
            
            if (headerName) headerName.textContent = fullName;
            if (profileName) profileName.textContent = fullName;
            
        }, 1500);
    }
}

// ===== DOCUMENT UPLOAD =====
function initDocumentUpload() {
    const uploadBtns = document.querySelectorAll('.btn-upload');
    const modal = document.getElementById('upload-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    const fileInput = document.getElementById('document-file');
    const fileInfo = document.getElementById('file-info');
    
    if (!modal) {
        console.warn('⚠️ Upload modal not found');
        return;
    }
    
    // Open modal on upload button click
    uploadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const docType = this.getAttribute('data-doc');
            const documentTypeSelect = document.getElementById('document-type');
            
            if (documentTypeSelect && docType) {
                documentTypeSelect.value = docType;
            }
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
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
    
    // File input change
    if (fileInput && fileInfo) {
        fileInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const fileSize = (file.size / 1024 / 1024).toFixed(2);
                fileInfo.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-file" style="color: var(--primary);"></i>
                        <div>
                            <div style="font-weight: 600;">${file.name}</div>
                            <div style="font-size: 0.75rem; color: var(--gray-500);">${fileSize} МБ</div>
                        </div>
                    </div>
                `;
                fileInfo.classList.add('active');
            }
        });
    }
    
    // Confirm upload
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => uploadDocument());
    }
}

// Close Upload Modal
function closeModal() {
    const modal = document.getElementById('upload-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Upload Document
function uploadDocument() {
    const confirmBtn = document.getElementById('modal-confirm');
    const fileInput = document.getElementById('document-file');
    
    if (!confirmBtn) return;
    
    if (!fileInput?.files[0]) {
        showMessage(getText('error-select-file'), 'error');
        return;
    }
    
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('uploading');
    confirmBtn.disabled = true;
    
    // Simulate upload
    setTimeout(() => {
        showMessage(getText('document-uploaded'), 'success');
        closeModal();
        
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;
        
        // Reset file input
        fileInput.value = '';
        const fileInfo = document.getElementById('file-info');
        if (fileInfo) {
            fileInfo.classList.remove('active');
        }
        
    }, 2000);
}

// ===== PROFILE STATS =====
function initProfileStats() {
    // Load from localStorage or use defaults
    const stats = JSON.parse(localStorage.getItem('migranthub_profile_stats') || '{"views": 0, "applications": 0, "housing": 0, "rating": 0}');
    
    // Update stat elements
    const statViews = document.getElementById('stat-profile-views');
    const statApplications = document.getElementById('stat-job-applications');
    const statHousing = document.getElementById('stat-housing-views');
    const statRating = document.getElementById('stat-rating');
    
    if (statViews) statViews.textContent = stats.views;
    if (statApplications) statApplications.textContent = stats.applications;
    if (statHousing) statHousing.textContent = stats.housing;
    if (statRating) statRating.textContent = stats.rating.toFixed(1);
}

// ===== LOAD PROFILE DATA =====
function loadProfileData() {
    // Load saved profile from localStorage
    const savedProfile = JSON.parse(localStorage.getItem('migranthub_profile') || '{}');
    const savedUser = JSON.parse(localStorage.getItem('migranthub_user') || '{}');
    
    // Update form fields
    if (savedProfile.lastName && document.getElementById('last-name')) {
        document.getElementById('last-name').value = savedProfile.lastName;
    }
    if (savedProfile.firstName && document.getElementById('first-name')) {
        document.getElementById('first-name').value = savedProfile.firstName;
    }
    if (savedProfile.middleName && document.getElementById('middle-name')) {
        document.getElementById('middle-name').value = savedProfile.middleName;
    }
    if (savedProfile.birthDate && document.getElementById('birth-date')) {
        document.getElementById('birth-date').value = savedProfile.birthDate;
    }
    if (savedProfile.citizenship && document.getElementById('citizenship')) {
        document.getElementById('citizenship').value = savedProfile.citizenship;
    }
    if (savedProfile.gender && document.getElementById('gender')) {
        document.getElementById('gender').value = savedProfile.gender;
    }
    if (savedProfile.phone && document.getElementById('phone')) {
        document.getElementById('phone').value = savedProfile.phone;
    }
    if (savedProfile.email && document.getElementById('email')) {
        document.getElementById('email').value = savedProfile.email;
    }
    if (savedProfile.city && document.getElementById('city')) {
        document.getElementById('city').value = savedProfile.city;
    }
    if (savedProfile.bio && document.getElementById('bio')) {
        document.getElementById('bio').value = savedProfile.bio;
    }
    
    // Update profile card
    const headerName = document.getElementById('header-user-name');
    const profileName = document.getElementById('profile-name');
    const profilePhone = document.getElementById('profile-phone');
    const profileRole = document.getElementById('profile-role');
    
    const fullName = `${savedProfile.firstName || savedUser.name || getText('user-guest')} ${savedProfile.lastName || ''}`;
    
    if (headerName) headerName.textContent = fullName;
    if (profileName) profileName.textContent = fullName;
    if (profilePhone) profilePhone.textContent = savedProfile.phone || savedUser.phone || '+7 (___) ___-__-__';
    if (profileRole) {
        const roleNames = {
            'migrant': getText('role-migrant'),
            'employer': getText('role-employer'),
            'landlord': getText('role-landlord'),
            'partner': getText('role-partner')
        };
        profileRole.textContent = roleNames[savedUser.role] || getText('role-migrant');
    }
    
    console.log('✅ Profile data loaded');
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
window.Profile = {
    initProfileForm,
    saveProfile,
    initDocumentUpload,
    initProfileStats,
    loadProfileData
};