/**
 * MigrantHub - Dashboard JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📊 Dashboard initializing...');
    
    try {
        checkUserAuth();
        loadUserData();
        initNavigation();
        loadDashboardStats();
        console.log('✅ Dashboard initialized successfully');
    } catch (e) {
        console.error('❌ Dashboard initialization error:', e);
    }
});

// ===== CHECK USER AUTH =====
function checkUserAuth() {
    const storedUser = localStorage.getItem('migranthub_user') || sessionStorage.getItem('migranthub_user');
    
    if (!storedUser) {
        console.warn('⚠️ User not authenticated, redirecting to login');
        // Uncomment for production:
        // window.location.href = 'login.html';
        return null;
    }
    
    try {
        return JSON.parse(storedUser);
    } catch (e) {
        console.error('❌ Error parsing user data:', e);
        return null;
    }
}

// ===== LOAD USER DATA =====
function loadUserData() {
    const user = checkUserAuth();
    if (!user) return;
    
    // Update header user name
    const headerUserName = document.getElementById('header-user-name');
    if (headerUserName) {
        headerUserName.textContent = user.name || getText('user-guest');
    }
    
    // Update profile card
    const profileName = document.getElementById('profile-name');
    const profilePhone = document.getElementById('profile-phone');
    const profileRole = document.getElementById('profile-role');
    
    if (profileName) profileName.textContent = user.name || getText('user-guest');
    if (profilePhone) profilePhone.textContent = user.phone || '+7 (___) ___-__-__';
    if (profileRole) {
        const roleNames = {
            'migrant': getText('role-migrant'),
            'employer': getText('role-employer'),
            'landlord': getText('role-landlord'),
            'partner': getText('role-partner')
        };
        profileRole.textContent = roleNames[user.role] || getText('role-migrant');
    }
    
    console.log('✅ User data loaded:', user.name);
}

// ===== INIT NAVIGATION =====
function initNavigation() {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const currentPath = window.location.pathname;
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && currentPath.includes(href)) {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        }
    });
    
    // Logout handlers
    const logoutBtns = document.querySelectorAll('#logout-btn, #logout-btn-sidebar');
    logoutBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    });
    
    console.log('✅ Navigation initialized');
}

// ===== LOGOUT FUNCTION =====
function logout() {
    localStorage.removeItem('migranthub_user');
    sessionStorage.removeItem('migranthub_user');
    localStorage.removeItem('migranthub_remember');
    
    console.log('✅ User logged out');
    window.location.href = 'login.html';
}

// ===== LOAD DASHBOARD STATS =====
function loadDashboardStats() {
    // Load from localStorage or use defaults
    const stats = JSON.parse(localStorage.getItem('migranthub_dashboard_stats') || '{}');
    
    const defaultStats = {
        jobApplications: 0,
        housingViews: 0,
        messages: 0,
        documents: 0
    };
    
    const finalStats = { ...defaultStats, ...stats };
    
    // Update stat elements
    updateStatElement('stat-job-applications', finalStats.jobApplications);
    updateStatElement('stat-housing-views', finalStats.housingViews);
    updateStatElement('stat-messages', finalStats.messages);
    updateStatElement('stat-documents', finalStats.documents);
    updateStatElement('stat-applications', finalStats.jobApplications);
    updateStatElement('stat-views', finalStats.housingViews);
    
    console.log('✅ Dashboard stats loaded:', finalStats);
}

// ===== UPDATE STAT ELEMENT =====
function updateStatElement(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        // Animate the number
        animateNumber(element, 0, value, 1000);
    }
}

// ===== ANIMATE NUMBER =====
function animateNumber(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ===== GET TEXT BY KEY =====
function getText(key) {
    const lang = localStorage.getItem('migranthub_lang') || 'ru';
    const t = window.MigrantHub?.translations?.[lang] || window.MigrantHub?.translations?.ru || {};
    return t[key] || key;
}

// ===== EXPORT FOR OTHER MODULES =====
window.Dashboard = {
    checkUserAuth,
    loadUserData,
    loadDashboardStats,
    logout
};