// Demo script for JobBuddy AI features
// This file contains demo functions to showcase the platform's capabilities

const DEMO = {
    // Demo conversation scenarios
    conversations: [
        {
            title: "Computer Science Graduate",
            messages: [
                { sender: "user", text: "Hi! I just graduated with a BSc in Computer Science. What career options do I have?" },
                { sender: "bot", text: "Congratulations on your graduation! With a BSc in Computer Science, you have numerous exciting career paths..." },
                { sender: "user", text: "I'm particularly interested in AI and machine learning. How should I prepare?" },
                { sender: "bot", text: "Great choice! AI/ML is one of the fastest-growing fields. Here's a comprehensive preparation roadmap..." }
            ]
        },
        {
            title: "Career Switcher",
            messages: [
                { sender: "user", text: "I have a degree in Business but want to transition to UX design. Is this possible?" },
                { sender: "bot", text: "Absolutely! Many successful UX designers come from diverse backgrounds, including business..." },
                { sender: "user", text: "What skills should I focus on learning first?" },
                { sender: "bot", text: "For UX design success, here are the essential skills to develop..." }
            ]
        },
        {
            title: "Remote Work Seeker",
            messages: [
                { sender: "user", text: "I want to find remote work opportunities in marketing. Where should I look?" },
                { sender: "bot", text: "Here are the best remote job platforms categorized by focus..." },
                { sender: "user", text: "How can I make my application stand out for remote positions?" },
                { sender: "bot", text: "Excellent question! Remote work applications require specific strategies..." }
            ]
        }
    ],

    // Quick demo questions
    quickQuestions: [
        "What jobs can I get with a BSc in CSE?",
        "How to prepare for a software engineering role?",
        "Suggest me some remote job platforms",
        "What skills do I need for UI/UX design?",
        "How to become a data scientist?",
        "What are entry-level finance jobs?",
        "Career opportunities in healthcare?",
        "How to build an impressive portfolio?",
        "What are the best job search strategies?",
        "How to succeed in my first job?"
    ],

    // Interactive demo mode
    mode: {
        isActive: false,
        currentScenario: 0,
        currentMessage: 0,
        autoPlayInterval: null
    }
};

// Demo functions
function startDemo(scenarioIndex = 0) {
    if (!window.CONFIG || !window.CONFIG.features.chatbot) {
        console.warn('Demo requires chatbot feature to be enabled');
        return;
    }

    DEMO.mode.isActive = true;
    DEMO.mode.currentScenario = scenarioIndex;
    DEMO.mode.currentMessage = 0;

    // Open chatbot if not already open
    if (!isChatbotOpen) {
        openChatbot();
    }

    // Clear existing messages (except welcome message)
    clearChatMessages();

    // Add demo indicator
    addDemoIndicator();

    // Start playing the scenario
    playDemoScenario();
}

function clearChatMessages() {
    const messagesContainer = document.getElementById('chatbot-messages');
    if (messagesContainer) {
        // Keep only the first welcome message
        const welcomeMessage = messagesContainer.querySelector('.bot-message');
        messagesContainer.innerHTML = '';
        if (welcomeMessage) {
            messagesContainer.appendChild(welcomeMessage);
        }
    }
}

function addDemoIndicator() {
    const demoIndicator = document.createElement('div');
    demoIndicator.className = 'demo-indicator';
    demoIndicator.innerHTML = `
        <div class="demo-banner">
            <i class="fas fa-play-circle"></i>
            <span>Demo Mode: ${DEMO.conversations[DEMO.mode.currentScenario].title}</span>
            <button onclick="stopDemo()" class="demo-stop">
                <i class="fas fa-stop"></i>
            </button>
        </div>
    `;

    // Add demo styles if not already present
    addDemoStyles();

    // Insert at top of chatbot
    const chatbotWidget = document.getElementById('chatbot-widget');
    const chatbotHeader = chatbotWidget.querySelector('.chatbot-header');
    chatbotHeader.after(demoIndicator);
}

function addDemoStyles() {
    if (document.getElementById('demo-styles')) return;

    const style = document.createElement('style');
    style.id = 'demo-styles';
    style.textContent = `
        .demo-indicator {
            background: linear-gradient(135deg, #f59e0b, #f97316);
            color: white;
            padding: 0.5rem;
            font-size: 0.875rem;
        }
        
        .demo-banner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        
        .demo-banner i {
            animation: pulse 2s infinite;
        }
        
        .demo-stop {
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.75rem;
        }
        
        .demo-stop:hover {
            background: rgba(255, 255, 255, 0.3);
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
        }
        
        .demo-message {
            border-left: 3px solid #f59e0b;
            animation: slideInDemo 0.5s ease-out;
        }
        
        @keyframes slideInDemo {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

function playDemoScenario() {
    const scenario = DEMO.conversations[DEMO.mode.currentScenario];
    const message = scenario.messages[DEMO.mode.currentMessage];

    if (!message) {
        // Scenario complete
        setTimeout(() => {
            if (DEMO.mode.isActive) {
                showDemoComplete();
            }
        }, 2000);
        return;
    }

    // Add message with demo styling
    setTimeout(() => {
        addDemoMessage(message.text, message.sender);
        DEMO.mode.currentMessage++;
        
        // Continue to next message
        if (DEMO.mode.isActive) {
            setTimeout(() => playDemoScenario(), message.sender === 'user' ? 1500 : 3000);
        }
    }, 1000);
}

function addDemoMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`, 'demo-message');

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('message-avatar');
    avatarDiv.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.innerHTML = formatMessage(message);

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    const messagesContainer = document.getElementById('chatbot-messages');
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showDemoComplete() {
    const completeMessage = `
        <div style="text-align: center; padding: 1rem; background: #f0fdf4; border-radius: 8px; margin: 1rem 0;">
            <i class="fas fa-check-circle" style="color: #10b981; font-size: 2rem; margin-bottom: 0.5rem;"></i>
            <h4 style="margin: 0.5rem 0; color: #065f46;">Demo Complete!</h4>
            <p style="margin: 0.5rem 0; color: #047857;">This was a demonstration of JobBuddy's AI career assistant.</p>
            <div style="margin-top: 1rem;">
                <button onclick="startDemo(${(DEMO.mode.currentScenario + 1) % DEMO.conversations.length})" 
                        style="background: #10b981; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; margin: 0.25rem; cursor: pointer;">
                    Next Demo
                </button>
                <button onclick="stopDemo()" 
                        style="background: #6b7280; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; margin: 0.25rem; cursor: pointer;">
                    Exit Demo
                </button>
            </div>
        </div>
    `;
    
    addDemoMessage(completeMessage, 'bot');
}

function stopDemo() {
    DEMO.mode.isActive = false;
    DEMO.mode.currentScenario = 0;
    DEMO.mode.currentMessage = 0;

    // Remove demo indicator
    const demoIndicator = document.querySelector('.demo-indicator');
    if (demoIndicator) {
        demoIndicator.remove();
    }

    // Clear demo messages and restore welcome message
    clearChatMessages();
    addMessage(`Demo ended. I'm ready to help with your real career questions! What would you like to know?`, 'bot');
}

// Quick demo functions for easy access
function demoCSEGraduate() {
    startDemo(0);
}

function demoCareerSwitcher() {
    startDemo(1);
}

function demoRemoteWork() {
    startDemo(2);
}

function runQuickDemo() {
    if (!isChatbotOpen) {
        openChatbot();
    }
    
    const randomQuestion = DEMO.quickQuestions[Math.floor(Math.random() * DEMO.quickQuestions.length)];
    setTimeout(() => {
        chatbotInput.value = randomQuestion;
        sendMessage();
    }, 500);
}

// Auto-start demo functions
function enableAutoDemo() {
    // Show demo options when chatbot is opened
    const originalOpenChatbot = window.openChatbot;
    window.openChatbot = function() {
        originalOpenChatbot();
        setTimeout(showDemoOptions, 1000);
    };
}

function showDemoOptions() {
    const demoOptionsMessage = `
        <div style="background: #eff6ff; border: 1px solid #3b82f6; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
            <h4 style="margin: 0 0 0.5rem 0; color: #1e40af;">
                <i class="fas fa-play-circle"></i> Try a Demo
            </h4>
            <p style="margin: 0.5rem 0; font-size: 0.875rem; color: #1e40af;">
                See how JobBuddy can help with realistic career scenarios:
            </p>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1rem;">
                <button onclick="demoCSEGraduate()" style="background: #3b82f6; color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.875rem;">
                    🎓 Computer Science Graduate
                </button>
                <button onclick="demoCareerSwitcher()" style="background: #8b5cf6; color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.875rem;">
                    🔄 Career Switcher
                </button>
                <button onclick="demoRemoteWork()" style="background: #10b981; color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.875rem;">
                    🏠 Remote Work Seeker
                </button>
                <button onclick="runQuickDemo()" style="background: #f59e0b; color: white; border: none; padding: 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.875rem;">
                    ⚡ Quick Random Demo
                </button>
            </div>
            <p style="margin: 0.75rem 0 0 0; font-size: 0.75rem; color: #6b7280;">
                Or ask your own career question below!
            </p>
        </div>
    `;
    
    addMessage(demoOptionsMessage, 'bot');
}

// Console helpers for developers
console.log(`
🎯 JobBuddy Demo Functions Available:
=====================================

Demo Scenarios:
• demoCSEGraduate()    - Computer Science graduate scenario
• demoCareerSwitcher() - Career transition scenario  
• demoRemoteWork()     - Remote work seeker scenario
• runQuickDemo()       - Random quick question demo

Demo Controls:
• startDemo(index)     - Start specific demo (0-2)
• stopDemo()           - Stop current demo
• enableAutoDemo()     - Show demo options when chatbot opens

Example: Type 'demoCSEGraduate()' in console to start the first demo!
`);

// Auto-enable demo options (can be disabled by setting to false)
if (window.CONFIG && window.CONFIG.development && window.CONFIG.development.debug) {
    enableAutoDemo();
}

// Export demo functions
if (typeof window !== 'undefined') {
    window.DEMO = DEMO;
    window.startDemo = startDemo;
    window.stopDemo = stopDemo;
    window.demoCSEGraduate = demoCSEGraduate;
    window.demoCareerSwitcher = demoCareerSwitcher;
    window.demoRemoteWork = demoRemoteWork;
    window.runQuickDemo = runQuickDemo;
    window.enableAutoDemo = enableAutoDemo;
}
