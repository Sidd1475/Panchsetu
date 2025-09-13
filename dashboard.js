// Dashboard Page JavaScript

class DashboardManager {
    constructor() {
        this.currentRole = 'patient';
        this.userData = this.getUserData();
        this.userSession = this.getUserSession();
        this.init();
    }

    init() {
        // Check authentication first
        if (!this.checkAuthentication()) {
            window.location.href = 'login.html';
            return;
        }
        
        this.bindEvents();
        this.updateUserInfo();
        this.animateProgressCircles();
        this.animateCharts();
        this.loadUserData();
    }

    // Check user authentication
    checkAuthentication() {
        const userSession = localStorage.getItem('panchsetu_user');
        if (!userSession) {
            return false;
        }
        
        try {
            const session = JSON.parse(userSession);
            const loginTime = new Date(session.loginTime);
            const now = new Date();
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            // Session expires after 24 hours
            if (hoursDiff > 24) {
                localStorage.removeItem('panchsetu_user');
                return false;
            }
            
            this.userSession = session;
            this.currentRole = session.role;
            return true;
        } catch (error) {
            localStorage.removeItem('panchsetu_user');
            return false;
        }
    }

    // Get user session
    getUserSession() {
        const userSession = localStorage.getItem('panchsetu_user');
        return userSession ? JSON.parse(userSession) : null;
    }

    // Get user data (simulated)
    getUserData() {
        return {
            patient: {
                name: 'John Doe',
                role: 'Patient',
                avatar: 'fas fa-user-circle',
                email: 'patient@panchsetu.com'
            },
            doctor: {
                name: 'Dr. Rajesh Sharma',
                role: 'Doctor',
                avatar: 'fas fa-user-md',
                email: 'doctor@panchsetu.com'
            },
            therapist: {
                name: 'Therapist Meera Singh',
                role: 'Therapist',
                avatar: 'fas fa-hands',
                email: 'therapist@panchsetu.com'
            }
        };
    }

    // Load user-specific data
    loadUserData() {
        if (this.userSession) {
            // Update user info based on session
            const userData = this.userData[this.userSession.role];
            if (userData) {
                userData.email = this.userSession.email;
            }
        }
    }

    // Bind events
    bindEvents() {
        // Role tab switching
        document.querySelectorAll('.role-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const role = tab.getAttribute('data-role');
                this.switchRole(role);
            });
        });

        // Quick action buttons
        document.getElementById('quickBook').addEventListener('click', () => {
            window.location.href = 'scheduling.html';
        });

        document.getElementById('viewProgress').addEventListener('click', () => {
            this.showProgressModal();
        });

        // Reminder check buttons
        document.querySelectorAll('.btn-check').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.markReminderComplete(e.target.closest('.reminder-item'));
            });
        });

        // Session action buttons
        document.querySelectorAll('.btn-primary').forEach(btn => {
            if (btn.textContent.includes('Start Session')) {
                btn.addEventListener('click', (e) => {
                    this.startSession(e.target.closest('.session-item, .appointment-item, .schedule-item'));
                });
            }
        });

        // Add note button
        const addNoteBtn = document.querySelector('.btn-small');
        if (addNoteBtn && addNoteBtn.textContent.includes('Add New Note')) {
            addNoteBtn.addEventListener('click', () => {
                this.showAddNoteModal();
            });
        }
    }

    // Switch between user roles
    switchRole(role) {
        // Update active tab
        document.querySelectorAll('.role-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-role="${role}"]`).classList.add('active');

        // Update active dashboard panel
        document.querySelectorAll('.dashboard-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        document.getElementById(`${role}-dashboard`).classList.add('active');

        // Update user info
        this.currentRole = role;
        this.updateUserInfo();

        // Re-animate elements for new panel
        setTimeout(() => {
            this.animateProgressCircles();
            this.animateCharts();
        }, 100);
    }

    // Update user information display
    updateUserInfo() {
        const userData = this.userData[this.currentRole];
        const userName = document.getElementById('userName');
        const userRole = document.getElementById('userRole');
        const userAvatar = document.querySelector('.user-avatar i');

        userName.textContent = `Welcome, ${userData.name}`;
        userRole.textContent = `${userData.role} Dashboard`;
        userAvatar.className = userData.avatar;
    }

    // Animate progress circles
    animateProgressCircles() {
        const progressCircles = document.querySelectorAll('.circle-progress');
        
        progressCircles.forEach(circle => {
            const progress = parseInt(circle.getAttribute('data-progress'));
            const progressText = circle.querySelector('.progress-text');
            
            // Reset animation
            circle.style.background = 'conic-gradient(#e0e0e0 0deg 360deg)';
            
            // Animate progress
            let currentProgress = 0;
            const increment = progress / 50;
            
            const animate = () => {
                if (currentProgress < progress) {
                    currentProgress += increment;
                    const degrees = (currentProgress / 100) * 360;
                    circle.style.background = `conic-gradient(#4a7c59 0deg ${degrees}deg, #e0e0e0 ${degrees}deg 360deg)`;
                    progressText.textContent = `${Math.round(currentProgress)}%`;
                    requestAnimationFrame(animate);
                } else {
                    circle.style.background = `conic-gradient(#4a7c59 0deg ${progress * 3.6}deg, #e0e0e0 ${progress * 3.6}deg 360deg)`;
                    progressText.textContent = `${progress}%`;
                }
            };
            
            animate();
        });
    }

    // Animate chart bars
    animateCharts() {
        const chartBars = document.querySelectorAll('.bar-fill');
        
        chartBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 500);
        });
    }

    // Mark reminder as complete
    markReminderComplete(reminderItem) {
        const checkBtn = reminderItem.querySelector('.btn-check');
        const icon = checkBtn.querySelector('i');
        
        // Toggle completion state
        if (checkBtn.classList.contains('completed')) {
            checkBtn.classList.remove('completed');
            icon.className = 'fas fa-check';
            reminderItem.style.opacity = '1';
        } else {
            checkBtn.classList.add('completed');
            icon.className = 'fas fa-times';
            reminderItem.style.opacity = '0.6';
        }
        
        // Add completion animation
        checkBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            checkBtn.style.transform = 'scale(1)';
        }, 200);
    }

    // Start a therapy session
    startSession(sessionItem) {
        const sessionType = sessionItem.querySelector('h4').textContent;
        const patientName = sessionItem.querySelector('p').textContent;
        
        // Show session start modal
        this.showSessionModal(sessionType, patientName);
    }

    // Show session start modal
    showSessionModal(sessionType, patientName) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Start Session</h3>
                    <button class="close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="session-info">
                        <h4>${sessionType}</h4>
                        <p>Patient: ${patientName}</p>
                        <p>Time: ${new Date().toLocaleTimeString()}</p>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-secondary" id="cancelSession">Cancel</button>
                        <button class="btn-primary" id="confirmStart">Start Session</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Bind modal events
        modal.querySelector('.close-modal').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.querySelector('#cancelSession').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.querySelector('#confirmStart').addEventListener('click', () => {
            this.confirmStartSession(modal, sessionType, patientName);
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    // Confirm session start
    confirmStartSession(modal, sessionType, patientName) {
        const confirmBtn = modal.querySelector('#confirmStart');
        const originalText = confirmBtn.textContent;
        
        confirmBtn.textContent = 'Starting...';
        confirmBtn.disabled = true;
        
        setTimeout(() => {
            this.closeModal(modal);
            alert(`Session started successfully!\n\n${sessionType}\nPatient: ${patientName}\nTime: ${new Date().toLocaleTimeString()}`);
        }, 2000);
    }

    // Show progress modal
    showProgressModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Detailed Progress Report</h3>
                    <button class="close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="progress-details">
                        <div class="progress-section">
                            <h4>Therapy Progress</h4>
                            <div class="progress-item">
                                <span>Abhyanga Sessions</span>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 80%"></div>
                                </div>
                                <span>8/10 completed</span>
                            </div>
                            <div class="progress-item">
                                <span>Shirodhara Sessions</span>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 60%"></div>
                                </div>
                                <span>3/5 completed</span>
                            </div>
                        </div>
                        <div class="progress-section">
                            <h4>Health Metrics</h4>
                            <div class="metrics-grid">
                                <div class="metric">
                                    <span class="metric-label">Energy Level</span>
                                    <span class="metric-value">85%</span>
                                </div>
                                <div class="metric">
                                    <span class="metric-label">Sleep Quality</span>
                                    <span class="metric-value">78%</span>
                                </div>
                                <div class="metric">
                                    <span class="metric-label">Stress Level</span>
                                    <span class="metric-value">45%</span>
                                </div>
                                <div class="metric">
                                    <span class="metric-label">Overall Wellness</span>
                                    <span class="metric-value">82%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-primary" id="closeProgress">Close</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Bind modal events
        modal.querySelector('.close-modal').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.querySelector('#closeProgress').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
        
        // Animate progress bars
        setTimeout(() => {
            modal.querySelectorAll('.progress-fill').forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }, 100);
    }

    // Show add note modal
    showAddNoteModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Add Session Note</h3>
                    <button class="close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form id="noteForm">
                        <div class="form-group">
                            <label for="noteTitle">Note Title</label>
                            <input type="text" id="noteTitle" name="noteTitle" required>
                        </div>
                        <div class="form-group">
                            <label for="noteContent">Note Content</label>
                            <textarea id="noteContent" name="noteContent" rows="4" required></textarea>
                        </div>
                        <div class="form-group">
                            <label for="patientName">Patient Name</label>
                            <input type="text" id="patientName" name="patientName" required>
                        </div>
                    </form>
                    <div class="modal-actions">
                        <button class="btn-secondary" id="cancelNote">Cancel</button>
                        <button class="btn-primary" id="saveNote">Save Note</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Bind modal events
        modal.querySelector('.close-modal').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.querySelector('#cancelNote').addEventListener('click', () => {
            this.closeModal(modal);
        });
        
        modal.querySelector('#saveNote').addEventListener('click', () => {
            this.saveNote(modal);
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });
    }

    // Save note
    saveNote(modal) {
        const form = modal.querySelector('#noteForm');
        const formData = new FormData(form);
        
        const noteData = {
            title: formData.get('noteTitle'),
            content: formData.get('noteContent'),
            patient: formData.get('patientName'),
            date: new Date().toLocaleDateString()
        };
        
        // Validate form
        if (!noteData.title || !noteData.content || !noteData.patient) {
            alert('Please fill in all fields');
            return;
        }
        
        const saveBtn = modal.querySelector('#saveNote');
        const originalText = saveBtn.textContent;
        
        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;
        
        setTimeout(() => {
            this.closeModal(modal);
            alert('Note saved successfully!');
            
            // In a real application, you would update the notes list here
            console.log('Note saved:', noteData);
        }, 1500);
    }

    // Close modal
    closeModal(modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('panchsetu_user');
        window.location.href = 'login.html';
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DashboardManager();
});

// Add smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation to dashboard cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe dashboard cards for animation
document.querySelectorAll('.dashboard-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add hover effects to interactive elements
document.querySelectorAll('.session-item, .appointment-item, .schedule-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(5px)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
    });
});

// Add click effects to buttons
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-small').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});
