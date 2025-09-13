// ORBIT AI Application JavaScript
class OrbitApp {
    constructor() {
        this.currentUser = null;
        this.currentModule = 'dashboard';
        this.currentChatRoom = null;
        this.currentSlide = 0;
        this.slides = [];
        this.isRecording = false;
        this.recordingTimer = null;
        this.recordingTime = 0;
        
        // Sample data
        this.sampleData = {
            "user_data": {
                "name": "Alex Johnson",
                "email": "alex.johnson@gmail.com",
                "photoURL": "/api/placeholder/40/40",
                "createdAt": "2025-09-01T10:00:00Z",
                "stats": {
                    "documents_created": 12,
                    "hours_practiced": 8.5,
                    "chat_messages": 127,
                    "code_files": 23
                }
            },
            "chat_rooms": [
                {
                    "id": "general",
                    "name": "General Discussion",
                    "description": "Open chat for all students",
                    "messages": [
                        {
                            "user": "Emma Chen",
                            "message": "Anyone working on their resume this week?",
                            "timestamp": "2025-09-12T09:30:00Z"
                        },
                        {
                            "user": "Marcus Rodriguez",
                            "message": "Yeah! The AI resume builder here is incredible",
                            "timestamp": "2025-09-12T09:32:00Z"
                        },
                        {
                            "user": "AI Assistant",
                            "message": "I can help optimize your resume for specific job postings. Just share the job description!",
                            "timestamp": "2025-09-12T09:33:00Z"
                        }
                    ]
                },
                {
                    "id": "study-group",
                    "name": "CS Study Group",
                    "description": "Computer Science students collaboration",
                    "messages": [
                        {
                            "user": "Sarah Kim",
                            "message": "Can anyone help debug this Python function?",
                            "timestamp": "2025-09-12T08:15:00Z"
                        },
                        {
                            "user": "David Park",
                            "message": "Share the code in the IDE module, I'll take a look",
                            "timestamp": "2025-09-12T08:17:00Z"
                        }
                    ]
                }
            ],
            "resume_templates": [
                {
                    "id": "modern",
                    "name": "Modern Professional",
                    "description": "Clean, ATS-friendly design"
                },
                {
                    "id": "creative",
                    "name": "Creative Portfolio",
                    "description": "Colorful design for creative fields"
                },
                {
                    "id": "academic",
                    "name": "Academic Research",
                    "description": "Traditional format for academia"
                }
            ],
            "portfolio_themes": [
                {
                    "id": "minimal",
                    "name": "Minimal Dark",
                    "preview": "Dark theme with clean typography"
                },
                {
                    "id": "gradient",
                    "name": "Gradient Modern",
                    "preview": "Colorful gradients and animations"
                },
                {
                    "id": "professional",
                    "name": "Professional Blue",
                    "preview": "Corporate-friendly design"
                }
            ],
            "code_snippets": [
                {
                    "language": "javascript",
                    "title": "React Component",
                    "code": "function Welcome(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}"
                },
                {
                    "language": "python",
                    "title": "Data Analysis",
                    "code": "import pandas as pd\n\ndf = pd.read_csv('data.csv')\nprint(df.head())"
                }
            ],
            "voice_scenarios": [
                {
                    "id": "job-interview",
                    "name": "Job Interview Practice",
                    "description": "Practice common interview questions"
                },
                {
                    "id": "presentation",
                    "name": "Presentation Skills",
                    "description": "Improve public speaking confidence"
                }
            ],
            "recent_activities": [
                {
                    "type": "document",
                    "title": "Created research paper outline",
                    "timestamp": "2025-09-12T11:00:00Z"
                },
                {
                    "type": "voice",
                    "title": "Completed interview practice session",
                    "timestamp": "2025-09-12T10:30:00Z"
                },
                {
                    "type": "code",
                    "title": "Fixed JavaScript debugging exercise",
                    "timestamp": "2025-09-12T09:45:00Z"
                },
                {
                    "type": "chat",
                    "title": "Helped peer with resume formatting",
                    "timestamp": "2025-09-12T09:15:00Z"
                }
            ]
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthState();
        this.loadUserData();
    }

    setupEventListeners() {
        // Authentication
        document.getElementById('googleSignIn')?.addEventListener('click', () => this.signIn());
        document.getElementById('logoutBtn')?.addEventListener('click', () => this.logout());

        // Navigation
        document.getElementById('menuToggle')?.addEventListener('click', () => this.toggleSidebar());
        
        // Module navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const module = item.dataset.module;
                this.switchModule(module);
            });
        });

        // Quick actions
        document.querySelectorAll('.quick-actions .btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const module = btn.dataset.module;
                if (module) {
                    this.switchModule(module);
                }
            });
        });

        // Tab system
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn));
        });

        // Career Tools
        this.setupCareerTools();
        
        // Productivity Tools
        this.setupProductivityTools();
        
        // Collaboration
        this.setupCollaboration();
        
        // Code IDE
        this.setupCodeIDE();
        
        // Voice Assistant
        this.setupVoiceAssistant();

        // Modal handlers
        this.setupModals();
    }

    checkAuthState() {
        const savedUser = localStorage.getItem('orbitUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showApp();
        } else {
            this.showLanding();
        }
    }

    signIn() {
        this.showLoading('Signing in with Google...');
        
        setTimeout(() => {
            this.currentUser = this.sampleData.user_data;
            localStorage.setItem('orbitUser', JSON.stringify(this.currentUser));
            this.hideLoading();
            this.showApp();
            this.loadUserData();
        }, 2000);
    }

    logout() {
        localStorage.removeItem('orbitUser');
        this.currentUser = null;
        this.showLanding();
    }

    showLanding() {
        document.getElementById('landing-page').classList.remove('hidden');
        document.getElementById('app').classList.add('hidden');
    }

    showApp() {
        document.getElementById('landing-page').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        this.updateUserInterface();
    }

    updateUserInterface() {
        if (this.currentUser) {
            document.getElementById('userName').textContent = this.currentUser.name;
            document.getElementById('welcomeName').textContent = this.currentUser.name.split(' ')[0];
            
            // Update stats
            const stats = this.currentUser.stats;
            document.getElementById('documentsCount').textContent = stats.documents_created;
            document.getElementById('hoursCount').textContent = stats.hours_practiced;
            document.getElementById('messagesCount').textContent = stats.chat_messages;
            document.getElementById('codeFilesCount').textContent = stats.code_files;
        }
    }

    loadUserData() {
        this.loadRecentActivity();
        this.loadChatRooms();
        this.loadPortfolioThemes();
        this.loadVoiceScenarios();
    }

    loadRecentActivity() {
        const container = document.getElementById('recentActivity');
        if (!container) return;

        container.innerHTML = '';
        this.sampleData.recent_activities.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'activity-item';
            
            const timeAgo = this.timeAgo(new Date(activity.timestamp));
            
            item.innerHTML = `
                <div class="activity-icon ${activity.type}">
                    <i class="fas fa-${this.getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${timeAgo}</p>
                </div>
            `;
            
            container.appendChild(item);
        });
    }

    getActivityIcon(type) {
        const icons = {
            document: 'file-alt',
            voice: 'microphone',
            code: 'code',
            chat: 'comments'
        };
        return icons[type] || 'circle';
    }

    timeAgo(date) {
        const now = new Date();
        const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
        
        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}d ago`;
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('open');
    }

    switchModule(moduleName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-module="${moduleName}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.module').forEach(module => {
            module.classList.remove('active');
        });
        document.getElementById(`${moduleName}-module`).classList.add('active');

        this.currentModule = moduleName;

        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('open');
        }
    }

    switchTab(tabBtn) {
        const tabSystem = tabBtn.closest('.career-tabs, .productivity-tabs, .voice-tabs');
        const tabName = tabBtn.dataset.tab;
        
        // Update tab buttons
        tabSystem.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        tabBtn.classList.add('active');

        // Update tab content
        const moduleContent = tabSystem.nextElementSibling.parentNode;
        moduleContent.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        moduleContent.querySelector(`#${tabName}-tab`).classList.add('active');
    }

    showLoading(message = 'Processing...') {
        const loading = document.getElementById('loadingIndicator');
        loading.querySelector('p').textContent = message;
        loading.classList.remove('hidden');
    }

    hideLoading() {
        document.getElementById('loadingIndicator').classList.add('hidden');
    }

    // Career Tools Setup
    setupCareerTools() {
        // Resume Builder
        document.getElementById('generateResume')?.addEventListener('click', () => {
            this.generateResume();
        });

        document.getElementById('exportResume')?.addEventListener('click', () => {
            this.exportResume();
        });

        // Portfolio Generator
        document.getElementById('generatePortfolio')?.addEventListener('click', () => {
            this.generatePortfolio();
        });

        // Document Generator
        document.getElementById('generateDocument')?.addEventListener('click', () => {
            this.generateDocument();
        });

        // Presentation Generator
        document.getElementById('generatePresentation')?.addEventListener('click', () => {
            this.generatePresentation();
        });

        // Slide navigation
        document.getElementById('prevSlide')?.addEventListener('click', () => {
            this.previousSlide();
        });

        document.getElementById('nextSlide')?.addEventListener('click', () => {
            this.nextSlide();
        });
    }

    generateResume() {
        const formData = {
            name: document.getElementById('resumeName').value,
            email: document.getElementById('resumeEmail').value,
            experience: document.getElementById('resumeExperience').value,
            skills: document.getElementById('resumeSkills').value,
            education: document.getElementById('resumeEducation').value
        };

        if (!formData.name || !formData.email) {
            alert('Please fill in at least name and email fields');
            return;
        }

        this.showLoading('AI is generating your resume...');

        setTimeout(() => {
            const preview = document.getElementById('resumePreview');
            preview.innerHTML = `
                <div style="font-family: Arial, sans-serif; padding: 20px; background: white; border: 1px solid #ddd;">
                    <h2 style="color: #2c3e50; margin-bottom: 5px;">${formData.name}</h2>
                    <p style="color: #7f8c8d; margin-bottom: 20px;">${formData.email}</p>
                    
                    <h3 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px;">Professional Experience</h3>
                    <p style="line-height: 1.6; margin-bottom: 20px;">${formData.experience || 'Experience details will be enhanced by AI based on your input.'}</p>
                    
                    <h3 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px;">Skills</h3>
                    <p style="line-height: 1.6; margin-bottom: 20px;">${formData.skills || 'Technical and soft skills will be optimized for ATS systems.'}</p>
                    
                    <h3 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px;">Education</h3>
                    <p style="line-height: 1.6;">${formData.education || 'Educational background with relevant coursework and achievements.'}</p>
                </div>
            `;
            this.hideLoading();
        }, 3000);
    }

    exportResume() {
        alert('Resume exported as PDF! (This is a simulation - in a real app, this would download a PDF file)');
    }

    loadPortfolioThemes() {
        const container = document.getElementById('themeSelector');
        if (!container) return;

        container.innerHTML = '';
        this.sampleData.portfolio_themes.forEach(theme => {
            const themeDiv = document.createElement('div');
            themeDiv.className = 'theme-option';
            themeDiv.dataset.themeId = theme.id;
            themeDiv.innerHTML = `
                <h4>${theme.name}</h4>
                <p>${theme.preview}</p>
            `;
            
            themeDiv.addEventListener('click', () => {
                container.querySelectorAll('.theme-option').forEach(opt => opt.classList.remove('selected'));
                themeDiv.classList.add('selected');
            });
            
            container.appendChild(themeDiv);
        });
    }

    generatePortfolio() {
        const selectedTheme = document.querySelector('.theme-option.selected');
        const bio = document.getElementById('portfolioBio').value;
        const projects = document.getElementById('portfolioProjects').value;

        if (!selectedTheme || !bio) {
            alert('Please select a theme and add a bio');
            return;
        }

        this.showLoading('Generating your portfolio website...');

        setTimeout(() => {
            const preview = document.getElementById('portfolioPreview');
            const themeName = selectedTheme.querySelector('h4').textContent;
            
            preview.innerHTML = `
                <div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 10px;">
                    <h2>${this.currentUser.name}'s Portfolio</h2>
                    <p><em>Theme: ${themeName}</em></p>
                    
                    <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; margin: 15px 0;">
                        <h3>About Me</h3>
                        <p>${bio}</p>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">
                        <h3>Projects</h3>
                        <p>${projects || 'Your projects will be showcased here'}</p>
                    </div>
                    
                    <div style="margin-top: 20px; text-align: center;">
                        <small>✨ Your portfolio is ready to deploy!</small>
                    </div>
                </div>
            `;
            this.hideLoading();
        }, 2500);
    }

    generateDocument() {
        const type = document.getElementById('documentType').value;
        const topic = document.getElementById('documentTopic').value;

        if (!topic) {
            alert('Please enter a topic or outline');
            return;
        }

        this.showLoading('AI is generating your document...');

        setTimeout(() => {
            const editor = document.querySelector('#documentEditor .editor-content');
            const templates = {
                essay: `<h2>Essay: ${topic}</h2><h3>Introduction</h3><p>This essay explores ${topic} and its implications in modern context...</p><h3>Main Body</h3><p>The key aspects to consider include...</p><h3>Conclusion</h3><p>In conclusion, ${topic} demonstrates...</p>`,
                report: `<h2>Report: ${topic}</h2><h3>Executive Summary</h3><p>This report analyzes ${topic} based on current research and data...</p><h3>Methodology</h3><p>Research was conducted using...</p><h3>Findings</h3><p>Key findings include...</p>`,
                notes: `<h2>Study Notes: ${topic}</h2><h3>Key Concepts</h3><ul><li>Main concept 1</li><li>Main concept 2</li><li>Main concept 3</li></ul><h3>Important Details</h3><p>Critical points to remember...</p>`,
                article: `<h2>Article: ${topic}</h2><h3>Overview</h3><p>This article discusses ${topic} and provides insights...</p><h3>Key Points</h3><p>The main arguments presented are...</p>`
            };
            
            editor.innerHTML = templates[type] || templates.essay;
            this.hideLoading();
        }, 2000);
    }

    generatePresentation() {
        const topic = document.getElementById('presentationTopic').value;
        const outline = document.getElementById('presentationOutline').value;

        if (!topic) {
            alert('Please enter a presentation topic');
            return;
        }

        this.showLoading('Creating your presentation slides...');

        setTimeout(() => {
            const points = outline.split('\n').filter(point => point.trim());
            this.slides = [
                { title: topic, content: 'Welcome to this presentation' },
                { title: 'Overview', content: 'What we\'ll cover today...' },
                ...points.map(point => ({ title: point.trim(), content: `Details about ${point.trim()}` })),
                { title: 'Thank You', content: 'Questions?' }
            ];
            
            this.currentSlide = 0;
            this.updateSlideView();
            this.hideLoading();
        }, 2000);
    }

    updateSlideView() {
        if (this.slides.length === 0) return;
        
        const slideContent = document.getElementById('slideContent');
        const counter = document.getElementById('slideCounter');
        const current = this.slides[this.currentSlide];
        
        slideContent.innerHTML = `
            <div>
                <h2>${current.title}</h2>
                <p>${current.content}</p>
            </div>
        `;
        
        counter.textContent = `Slide ${this.currentSlide + 1} of ${this.slides.length}`;
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.currentSlide--;
            this.updateSlideView();
        }
    }

    nextSlide() {
        if (this.currentSlide < this.slides.length - 1) {
            this.currentSlide++;
            this.updateSlideView();
        }
    }

    // Productivity Tools Setup
    setupProductivityTools() {
        document.getElementById('addInvoiceItem')?.addEventListener('click', () => {
            this.addInvoiceItem();
        });

        document.getElementById('generateInvoice')?.addEventListener('click', () => {
            this.generateInvoice();
        });

        // Remove item handlers (delegated)
        document.getElementById('invoiceItems')?.addEventListener('click', (e) => {
            if (e.target.closest('.remove-item')) {
                e.target.closest('.invoice-item').remove();
                this.updateInvoiceTotal();
            }
        });

        // Update total on input changes
        document.getElementById('invoiceItems')?.addEventListener('input', () => {
            this.updateInvoiceTotal();
        });
    }

    addInvoiceItem() {
        const container = document.getElementById('invoiceItems');
        const item = document.createElement('div');
        item.className = 'invoice-item';
        item.innerHTML = `
            <input type="text" class="form-control" placeholder="Description" name="description">
            <input type="number" class="form-control" placeholder="Quantity" name="quantity" value="1">
            <input type="number" class="form-control" placeholder="Rate" name="rate" step="0.01">
            <button type="button" class="btn btn--outline btn--sm remove-item">Remove</button>
        `;
        container.appendChild(item);
    }

    updateInvoiceTotal() {
        const items = document.querySelectorAll('.invoice-item');
        let total = 0;
        
        items.forEach(item => {
            const quantity = parseFloat(item.querySelector('[name="quantity"]').value) || 0;
            const rate = parseFloat(item.querySelector('[name="rate"]').value) || 0;
            total += quantity * rate;
        });

        // Update or create total display
        let totalDiv = document.querySelector('.invoice-total');
        if (!totalDiv) {
            totalDiv = document.createElement('div');
            totalDiv.className = 'invoice-total';
            document.getElementById('invoiceItems').after(totalDiv);
        }
        totalDiv.innerHTML = `Total: $${total.toFixed(2)}`;
    }

    generateInvoice() {
        const clientName = document.getElementById('clientName').value;
        const clientEmail = document.getElementById('clientEmail').value;
        const dueDate = document.getElementById('invoiceDueDate').value;

        if (!clientName || !clientEmail) {
            alert('Please fill in client information');
            return;
        }

        this.showLoading('Generating invoice...');

        setTimeout(() => {
            const items = Array.from(document.querySelectorAll('.invoice-item')).map(item => ({
                description: item.querySelector('[name="description"]').value,
                quantity: parseFloat(item.querySelector('[name="quantity"]').value) || 0,
                rate: parseFloat(item.querySelector('[name="rate"]').value) || 0
            }));

            const total = items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);

            const preview = document.getElementById('invoicePreview');
            preview.innerHTML = `
                <div style="font-family: Arial, sans-serif; padding: 20px; background: white; border: 1px solid #ddd;">
                    <h2 style="color: #2c3e50;">INVOICE</h2>
                    <div style="margin-bottom: 20px;">
                        <strong>Bill To:</strong><br>
                        ${clientName}<br>
                        ${clientEmail}
                    </div>
                    <div style="margin-bottom: 20px;">
                        <strong>Due Date:</strong> ${dueDate || 'Not specified'}
                    </div>
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                        <thead>
                            <tr style="background: #f8f9fa;">
                                <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Description</th>
                                <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Qty</th>
                                <th style="border: 1px solid #ddd; padding: 8px; text-align: right;">Rate</th>
                                <th style="border: 1px solid #ddd; padding: 8px; text-align: right;">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${items.map(item => `
                                <tr>
                                    <td style="border: 1px solid #ddd; padding: 8px;">${item.description}</td>
                                    <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${item.quantity}</td>
                                    <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${item.rate.toFixed(2)}</td>
                                    <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${(item.quantity * item.rate).toFixed(2)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <div style="text-align: right; font-size: 18px; font-weight: bold;">
                        Total: $${total.toFixed(2)}
                    </div>
                </div>
            `;
            this.hideLoading();
        }, 1500);
    }

    // Collaboration Setup
    setupCollaboration() {
        document.getElementById('createRoom')?.addEventListener('click', () => {
            document.getElementById('createRoomModal').classList.remove('hidden');
        });

        document.getElementById('sendMessage')?.addEventListener('click', () => {
            this.sendMessage();
        });

        document.getElementById('messageInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        document.getElementById('openAiChat')?.addEventListener('click', () => {
            this.openAiChat();
        });
    }

    loadChatRooms() {
        const container = document.getElementById('chatRooms');
        if (!container) return;

        container.innerHTML = '';
        this.sampleData.chat_rooms.forEach(room => {
            const roomDiv = document.createElement('div');
            roomDiv.className = 'chat-room';
            roomDiv.dataset.roomId = room.id;
            roomDiv.innerHTML = `
                <h4>${room.name}</h4>
                <p>${room.description}</p>
            `;
            
            roomDiv.addEventListener('click', () => {
                this.selectChatRoom(room.id);
            });
            
            container.appendChild(roomDiv);
        });
    }

    selectChatRoom(roomId) {
        // Update room selection
        document.querySelectorAll('.chat-room').forEach(room => {
            room.classList.remove('active');
        });
        document.querySelector(`[data-room-id="${roomId}"]`).classList.add('active');

        // Load messages
        const room = this.sampleData.chat_rooms.find(r => r.id === roomId);
        if (room) {
            this.currentChatRoom = room;
            document.getElementById('currentRoomName').textContent = room.name;
            this.loadChatMessages(room.messages);
            
            // Enable message input
            document.getElementById('messageInput').disabled = false;
            document.getElementById('sendMessage').disabled = false;
        }
    }

    loadChatMessages(messages) {
        const container = document.getElementById('chatMessages');
        container.innerHTML = '';
        
        messages.forEach(message => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${message.user === 'AI Assistant' ? 'ai-message' : ''}`;
            
            const timestamp = new Date(message.timestamp).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
            
            messageDiv.innerHTML = `
                <div class="message-header">
                    <span class="message-sender">${message.user}</span>
                    <span class="message-time">${timestamp}</span>
                </div>
                <div class="message-content">${message.message}</div>
            `;
            
            container.appendChild(messageDiv);
        });
        
        container.scrollTop = container.scrollHeight;
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (!message || !this.currentChatRoom) return;
        
        // Add user message
        const newMessage = {
            user: this.currentUser.name,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        this.currentChatRoom.messages.push(newMessage);
        this.loadChatMessages(this.currentChatRoom.messages);
        
        input.value = '';
        
        // Simulate AI response for certain keywords
        setTimeout(() => {
            if (message.toLowerCase().includes('help') || message.toLowerCase().includes('ai')) {
                const aiResponse = {
                    user: 'AI Assistant',
                    message: this.getAiResponse(message),
                    timestamp: new Date().toISOString()
                };
                this.currentChatRoom.messages.push(aiResponse);
                this.loadChatMessages(this.currentChatRoom.messages);
            }
        }, 1000);
    }

    getAiResponse(message) {
        const responses = [
            "I'd be happy to help! Can you provide more details about what you need assistance with?",
            "Great question! Let me break this down for you...",
            "Based on what you're asking, I recommend checking out the Career Tools section for resume help.",
            "For coding questions, the Code IDE module has AI-powered debugging features!",
            "That's an interesting challenge. Have you tried using the Voice Assistant for practice?",
            "I can help you optimize that. Would you like me to suggest some improvements?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    openAiChat() {
        alert('AI Chat feature would open a dedicated AI assistant interface here!');
    }

    // Code IDE Setup
    setupCodeIDE() {
        document.getElementById('runCode')?.addEventListener('click', () => {
            this.runCode();
        });

        document.getElementById('aiFixCode')?.addEventListener('click', () => {
            this.aiFixCode();
        });

        document.getElementById('saveCode')?.addEventListener('click', () => {
            this.saveCode();
        });

        document.getElementById('languageSelector')?.addEventListener('change', (e) => {
            this.updateCodeEditor(e.target.value);
        });

        // Load sample code
        this.loadSampleCode();
    }

    loadSampleCode() {
        const editor = document.getElementById('codeEditor');
        if (editor) {
            editor.value = '// Welcome to ORBIT AI Code IDE\n// Start coding here...\n\nfunction helloWorld() {\n  console.log("Hello, World!");\n}\n\nhelloWorld();';
        }
    }

    updateCodeEditor(language) {
        const editor = document.getElementById('codeEditor');
        const samples = {
            javascript: 'function helloWorld() {\n  console.log("Hello, World!");\n}\n\nhelloWorld();',
            python: 'def hello_world():\n    print("Hello, World!")\n\nhello_world()',
            html: '<!DOCTYPE html>\n<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <h1>Hello, World!</h1>\n</body>\n</html>',
            css: 'body {\n    font-family: Arial, sans-serif;\n    margin: 0;\n    padding: 20px;\n}\n\nh1 {\n    color: #333;\n}'
        };
        
        editor.value = samples[language] || samples.javascript;
    }

    runCode() {
        const code = document.getElementById('codeEditor').value;
        const language = document.getElementById('languageSelector').value;
        const output = document.getElementById('codeOutput');
        
        this.showLoading('Running code...');
        
        setTimeout(() => {
            if (language === 'javascript') {
                try {
                    // Simulate code execution
                    const result = eval(code);
                    output.innerHTML = `<div style="color: green;">✓ Code executed successfully</div><pre>${String(result || 'undefined')}</pre>`;
                } catch (error) {
                    output.innerHTML = `<div style="color: red;">✗ Error: ${error.message}</div>`;
                }
            } else {
                output.innerHTML = `<div style="color: blue;">✓ ${language.toUpperCase()} code would execute here</div><pre>Simulated output for ${language}</pre>`;
            }
            this.hideLoading();
        }, 1000);
    }

    aiFixCode() {
        const code = document.getElementById('codeEditor').value;
        if (!code.trim()) {
            alert('Please write some code first');
            return;
        }

        this.showLoading('AI is analyzing your code...');
        
        setTimeout(() => {
            const suggestions = document.getElementById('aiSuggestions');
            const aiTips = [
                "✓ Code structure looks good",
                "💡 Consider adding error handling with try-catch blocks",
                "🎯 Variable names could be more descriptive",
                "⚡ This function could be optimized for better performance",
                "📝 Adding comments would improve readability",
                "🔧 Consider breaking this into smaller functions"
            ];
            
            const randomTips = aiTips.sort(() => 0.5 - Math.random()).slice(0, 3);
            
            suggestions.innerHTML = `
                <div style="padding: 10px; background: var(--color-bg-3); border-radius: 8px;">
                    <h4>AI Code Analysis</h4>
                    ${randomTips.map(tip => `<p style="margin: 8px 0;">${tip}</p>`).join('')}
                    <button class="btn btn--sm btn--primary" style="margin-top: 10px;">Apply Suggestions</button>
                </div>
            `;
            this.hideLoading();
        }, 2000);
    }

    saveCode() {
        const code = document.getElementById('codeEditor').value;
        const language = document.getElementById('languageSelector').value;
        
        if (!code.trim()) {
            alert('No code to save');
            return;
        }

        // Simulate saving
        alert(`Code saved as ${language}_project_${Date.now()}.${language === 'javascript' ? 'js' : language}`);
        
        // Update stats
        this.currentUser.stats.code_files++;
        document.getElementById('codeFilesCount').textContent = this.currentUser.stats.code_files;
        localStorage.setItem('orbitUser', JSON.stringify(this.currentUser));
    }

    // Voice Assistant Setup
    setupVoiceAssistant() {
        document.getElementById('recordBtn')?.addEventListener('click', () => {
            this.toggleRecording();
        });

        document.getElementById('startRoleplay')?.addEventListener('click', () => {
            this.startRoleplay();
        });

        document.getElementById('endRoleplay')?.addEventListener('click', () => {
            this.endRoleplay();
        });

        document.getElementById('getFeedback')?.addEventListener('click', () => {
            this.getFeedback();
        });

        this.loadVoiceScenarios();
        this.setupScenarioCards();
    }

    loadVoiceScenarios() {
        const container = document.getElementById('voiceScenarios');
        if (!container) return;

        container.innerHTML = '';
        this.sampleData.voice_scenarios.forEach((scenario, index) => {
            const scenarioDiv = document.createElement('button');
            scenarioDiv.className = `scenario-btn ${index === 0 ? 'active' : ''}`;
            scenarioDiv.dataset.scenarioId = scenario.id;
            scenarioDiv.innerHTML = `
                <strong>${scenario.name}</strong><br>
                <small>${scenario.description}</small>
            `;
            
            scenarioDiv.addEventListener('click', () => {
                container.querySelectorAll('.scenario-btn').forEach(btn => btn.classList.remove('active'));
                scenarioDiv.classList.add('active');
            });
            
            container.appendChild(scenarioDiv);
        });
    }

    setupScenarioCards() {
        document.querySelectorAll('.scenario-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.scenario-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
            });
        });
    }

    toggleRecording() {
        const recordBtn = document.getElementById('recordBtn');
        const status = document.getElementById('recordStatus');
        const timer = document.getElementById('recordTimer');
        
        if (!this.isRecording) {
            // Start recording
            this.isRecording = true;
            this.recordingTime = 0;
            recordBtn.classList.add('recording');
            recordBtn.innerHTML = '<i class="fas fa-stop"></i>';
            status.textContent = 'Recording in progress...';
            
            this.recordingTimer = setInterval(() => {
                this.recordingTime++;
                const minutes = Math.floor(this.recordingTime / 60);
                const seconds = this.recordingTime % 60;
                timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                // Simulate live transcript
                this.updateLiveTranscript();
            }, 1000);
            
        } else {
            // Stop recording
            this.stopRecording();
        }
    }

    stopRecording() {
        this.isRecording = false;
        clearInterval(this.recordingTimer);
        
        const recordBtn = document.getElementById('recordBtn');
        const status = document.getElementById('recordStatus');
        
        recordBtn.classList.remove('recording');
        recordBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        status.textContent = 'Recording complete. Click to start new recording';
        
        // Simulate analysis
        setTimeout(() => {
            this.analyzeRecording();
        }, 1000);
    }

    updateLiveTranscript() {
        const transcript = document.getElementById('liveTranscript');
        const sampleTexts = [
            "Hello, my name is Alex Johnson and I'm excited to be here today...",
            "I have three years of experience in web development, specializing in React and Node.js...",
            "My passion for coding started in college when I built my first web application...",
            "I believe teamwork and clear communication are essential for project success...",
            "Thank you for this opportunity to discuss my qualifications with you..."
        ];
        
        const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
        transcript.innerHTML = `<p class="typing">${randomText.substring(0, Math.min(this.recordingTime * 8, randomText.length))}</p>`;
    }

    analyzeRecording() {
        // Simulate analysis metrics
        const wpm = Math.floor(120 + Math.random() * 60); // 120-180 WPM
        const fillers = Math.floor(Math.random() * 8); // 0-8 filler words
        const grammar = Math.floor(85 + Math.random() * 15); // 85-100
        const confidence = Math.floor(75 + Math.random() * 25); // 75-100
        
        document.getElementById('wpmCount').textContent = wpm;
        document.getElementById('fillerCount').textContent = fillers;
        document.getElementById('grammarScore').textContent = grammar;
        document.getElementById('confidenceLevel').textContent = confidence;
        
        // Update user stats
        this.currentUser.stats.hours_practiced += this.recordingTime / 3600;
        document.getElementById('hoursCount').textContent = this.currentUser.stats.hours_practiced.toFixed(1);
        localStorage.setItem('orbitUser', JSON.stringify(this.currentUser));
    }

    startRoleplay() {
        const selectedCard = document.querySelector('.scenario-card.selected');
        if (!selectedCard) {
            alert('Please select a roleplay scenario');
            return;
        }
        
        document.querySelector('.roleplay-setup').style.display = 'none';
        document.getElementById('roleplaySession').style.display = 'block';
        
        const scenario = selectedCard.dataset.scenario;
        this.simulateRoleplayConversation(scenario);
    }

    simulateRoleplayConversation(scenario) {
        const conversationArea = document.getElementById('conversationArea');
        const conversations = {
            interview: [
                { speaker: 'Interviewer', message: 'Tell me about yourself and your experience.' },
                { speaker: 'You', message: 'I\'m a passionate developer with 3 years of experience...' },
                { speaker: 'Interviewer', message: 'What are your biggest strengths?' },
                { speaker: 'You', message: 'My attention to detail and problem-solving skills...' }
            ],
            presentation: [
                { speaker: 'AI Coach', message: 'Let\'s practice your presentation opening. Go ahead!' },
                { speaker: 'You', message: 'Good morning everyone, today I\'ll be presenting...' },
                { speaker: 'AI Coach', message: 'Great start! Try to project your voice more confidently.' }
            ]
        };
        
        const conv = conversations[scenario] || conversations.interview;
        conversationArea.innerHTML = '';
        
        conv.forEach((message, index) => {
            setTimeout(() => {
                const messageDiv = document.createElement('div');
                messageDiv.className = 'message';
                messageDiv.innerHTML = `
                    <div class="message-header">
                        <span class="message-sender">${message.speaker}</span>
                    </div>
                    <div class="message-content">${message.message}</div>
                `;
                conversationArea.appendChild(messageDiv);
                conversationArea.scrollTop = conversationArea.scrollHeight;
            }, index * 2000);
        });
    }

    endRoleplay() {
        document.querySelector('.roleplay-setup').style.display = 'block';
        document.getElementById('roleplaySession').style.display = 'none';
        document.getElementById('conversationArea').innerHTML = '';
        
        // Clear selected scenario
        document.querySelectorAll('.scenario-card').forEach(card => {
            card.classList.remove('selected');
        });
    }

    getFeedback() {
        alert('🎯 Roleplay Feedback:\n\n✓ Good eye contact simulation\n✓ Clear articulation\n💡 Try to reduce filler words\n💡 Speak with more confidence\n\nOverall Score: 85/100');
    }

    // Modal Setup
    setupModals() {
        document.getElementById('cancelCreateRoom')?.addEventListener('click', () => {
            document.getElementById('createRoomModal').classList.add('hidden');
        });

        document.getElementById('confirmCreateRoom')?.addEventListener('click', () => {
            this.createNewRoom();
        });

        // Close modal on outside click
        document.getElementById('createRoomModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'createRoomModal') {
                document.getElementById('createRoomModal').classList.add('hidden');
            }
        });
    }

    createNewRoom() {
        const name = document.getElementById('newRoomName').value;
        const description = document.getElementById('newRoomDescription').value;
        
        if (!name) {
            alert('Please enter a room name');
            return;
        }

        const newRoom = {
            id: 'room_' + Date.now(),
            name: name,
            description: description || 'No description',
            messages: []
        };
        
        this.sampleData.chat_rooms.push(newRoom);
        this.loadChatRooms();
        
        // Clear form and close modal
        document.getElementById('newRoomName').value = '';
        document.getElementById('newRoomDescription').value = '';
        document.getElementById('createRoomModal').classList.add('hidden');
        
        alert('Room created successfully!');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new OrbitApp();
});