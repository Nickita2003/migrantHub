/**
 * MigrantHub - Community Page JavaScript
 * Полная версия без ошибок
 */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('💬 Community page initializing...');
    
    try {
        initCreateTopicModal();
        initVoteButtons();
        initForumEnter();
        initMentorContact();
        loadCommunityData();
        console.log('✅ Community page initialized successfully');
    } catch (e) {
        console.error('❌ Community page initialization error:', e);
    }
});

// ===== CREATE TOPIC MODAL =====
function initCreateTopicModal() {
    const modal = document.getElementById('create-topic-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    
    if (!modal) {
        console.warn('⚠️ Create topic modal not found');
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
    
    // Confirm create topic
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => createTopic());
    }
}

// Open Create Topic Modal
function openCreateTopicModal() {
    const modal = document.getElementById('create-topic-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('create-topic-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Create Topic
function createTopic() {
    const confirmBtn = document.getElementById('modal-confirm');
    const titleInput = document.getElementById('topic-title');
    const categoryInput = document.getElementById('topic-category');
    const contentInput = document.getElementById('topic-content');
    
    if (!confirmBtn) return;
    
    // Validation
    if (!titleInput?.value || !categoryInput?.value || !contentInput?.value) {
        showMessage(getText('error-fill-fields'), 'error');
        return;
    }
    
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + getText('processing');
    confirmBtn.disabled = true;
    
    // Simulate topic creation
    setTimeout(() => {
        showMessage(getText('topic-created'), 'success');
        closeModal();
        
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;
        
        // Reset form
        if (titleInput) titleInput.value = '';
        if (categoryInput) categoryInput.value = '';
        if (contentInput) contentInput.value = '';
        const forumInput = document.getElementById('topic-forum');
        if (forumInput) forumInput.value = 'general';
        const tagsInput = document.getElementById('topic-tags');
        if (tagsInput) tagsInput.value = '';
        
        // Add to topics list (simulated)
        addNewTopic(titleInput.value, categoryInput.value);
        
    }, 1500);
}

// Add New Topic to List
function addNewTopic(title, category) {
    const topicsList = document.getElementById('topics-list');
    if (!topicsList) return;
    
    const categoryNames = {
        'documents': getText('category-documents'),
        'work': getText('category-work'),
        'housing': getText('category-housing'),
        'education': getText('category-education'),
        'legal': getText('category-legal'),
        'general': getText('category-general')
    };
    
    const newTopic = document.createElement('div');
    newTopic.className = 'topic-item';
    newTopic.innerHTML = `
        <div class="topic-vote">
            <button class="vote-btn vote-up"><i class="fas fa-chevron-up"></i></button>
            <span class="vote-count">0</span>
            <button class="vote-btn vote-down"><i class="fas fa-chevron-down"></i></button>
        </div>
        <div class="topic-content">
            <div class="topic-header">
                <h4 class="topic-title">${title}</h4>
                <div class="topic-tags">
                    <span class="topic-tag tag-blue">${categoryNames[category] || category}</span>
                    <span class="topic-tag tag-green">${getText('tag-new')}</span>
                </div>
            </div>
            <p class="topic-preview">${getText('topic-new-preview')}</p>
            <div class="topic-meta">
                <div class="topic-author">
                    <div class="author-avatar">👤</div>
                    <div class="author-info">
                        <span class="author-name">${getText('you')}</span>
                        <span class="author-country">🇷🇺 Россия</span>
                    </div>
                </div>
                <div class="topic-stats">
                    <span class="topic-stat">
                        <i class="fas fa-comment"></i>
                        <span>${getText('topic-no-replies')}</span>
                    </span>
                    <span class="topic-stat">
                        <i class="fas fa-eye"></i>
                        <span>${getText('topic-1-view')}</span>
                    </span>
                    <span class="topic-time">${getText('topic-just-now')}</span>
                </div>
            </div>
        </div>
    `;
    
    topicsList.insertBefore(newTopic, topicsList.firstChild);
}

// Vote Buttons
function initVoteButtons() {
    document.querySelectorAll('.vote-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const voteCount = this.parentElement.querySelector('.vote-count');
            let count = parseInt(voteCount.textContent) || 0;
            
            if (this.classList.contains('vote-up')) {
                if (this.classList.contains('active')) {
                    this.classList.remove('active');
                    count--;
                } else {
                    const downBtn = this.parentElement.querySelector('.vote-down');
                    if (downBtn.classList.contains('active')) {
                        downBtn.classList.remove('active');
                        count++;
                    }
                    this.classList.add('active');
                    count++;
                }
            } else if (this.classList.contains('vote-down')) {
                if (this.classList.contains('active')) {
                    this.classList.remove('active');
                    count++;
                } else {
                    const upBtn = this.parentElement.querySelector('.vote-up');
                    if (upBtn.classList.contains('active')) {
                        upBtn.classList.remove('active');
                        count--;
                    }
                    this.classList.add('active');
                    count--;
                }
            }
            
            voteCount.textContent = count;
            showMessage(getText('vote-recorded'), 'success');
        });
    });
}

// Forum Enter
function initForumEnter() {
    document.querySelectorAll('.forum-enter').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const forumCard = this.closest('.forum-card');
            const forumTitle = forumCard?.querySelector('.forum-title')?.textContent || getText('forum-default');
            
            showMessage(getText('entering-forum').replace('{forum}', forumTitle), 'success');
        });
    });
}

// Mentor Contact
function initMentorContact() {
    document.querySelectorAll('.btn-contact-mentor').forEach(btn => {
        btn.addEventListener('click', function() {
            const mentor = this.getAttribute('data-mentor');
            
            const mentorNames = {
                'bahrom': getText('mentor-1-name'),
                'madina': getText('mentor-2-name'),
                'anwar': getText('mentor-3-name')
            };
            
            showMessage(getText('mentor-contact-sent').replace('{mentor}', mentorNames[mentor] || mentor), 'success');
        });
    });
}

// Load Community Data
function loadCommunityData() {
    // Load saved data from localStorage
    const savedStats = JSON.parse(localStorage.getItem('migranthub_community_stats') || '{"messages": 0, "likes": 0, "saves": 0}');
    
    // Update sidebar stats
    const statMessages = document.getElementById('stat-messages');
    const statLikes = document.getElementById('stat-likes');
    const statSaves = document.getElementById('stat-saves');
    
    if (statMessages) statMessages.textContent = savedStats.messages;
    if (statLikes) statLikes.textContent = savedStats.likes;
    if (statSaves) statSaves.textContent = savedStats.saves;
    
    console.log('✅ Community data loaded');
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
window.Community = {
    initCreateTopicModal,
    openCreateTopicModal,
    initVoteButtons,
    initForumEnter,
    initMentorContact,
    loadCommunityData
};