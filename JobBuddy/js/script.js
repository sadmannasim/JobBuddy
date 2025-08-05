// Global variables
let isChatbotOpen = false;
let isTyping = false;

// DOM elements (will be initialized after DOM loads)
let chatbotWidget, chatbotToggle, chatbotMessages, chatbotInput, sendButton, loadingOverlay;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements
    chatbotWidget = document.getElementById('chatbot-widget');
    chatbotToggle = document.getElementById('chatbot-toggle');
    chatbotMessages = document.getElementById('chatbot-messages');
    chatbotInput = document.getElementById('chatbot-input');
    sendButton = document.getElementById('send-button');
    loadingOverlay = document.getElementById('loading-overlay');
    
    initializeEventListeners();
    initializeSmoothScrolling();
    initializeNavigation();
});

// Event Listeners
function initializeEventListeners() {
    // Chatbot input events
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Prevent empty messages
        chatbotInput.addEventListener('input', function() {
            const hasText = this.value.trim().length > 0;
            if (sendButton) {
                sendButton.disabled = !hasText;
            }
        });
    }

    // Navigation toggle for mobile
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close chatbot when clicking outside
    document.addEventListener('click', function(e) {
        if (isChatbotOpen && chatbotWidget && chatbotToggle && 
            !chatbotWidget.contains(e.target) && !chatbotToggle.contains(e.target)) {
            closeChatbot();
        }
    });
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navigation effects
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Chatbot Functions
function toggleChatbot() {
    if (isChatbotOpen) {
        closeChatbot();
    } else {
        openChatbot();
    }
}

function openChatbot() {
    if (chatbotWidget && chatbotToggle) {
        chatbotWidget.classList.add('active');
        chatbotToggle.style.display = 'none';
        isChatbotOpen = true;
        
        // Focus on input for better UX
        setTimeout(() => {
            if (chatbotInput) {
                chatbotInput.focus();
            }
        }, 300);
    }
}

function closeChatbot() {
    if (chatbotWidget && chatbotToggle) {
        chatbotWidget.classList.remove('active');
        chatbotToggle.style.display = 'flex';
        isChatbotOpen = false;
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Send message function
async function sendMessage() {
    const message = chatbotInput.value.trim();
    if (!message || isTyping) return;

    // Add user message to chat
    addMessage(message, 'user');
    chatbotInput.value = '';
    if (sendButton) {
        sendButton.disabled = true;
    }

    // Show typing indicator
    showTypingIndicator();

    try {
        // Get AI response using Gemini API
        const response = await getGeminiResponse(message);
        hideTypingIndicator();
        addMessage(response, 'bot');
    } catch (error) {
        hideTypingIndicator();
        console.error('Chatbot error:', error);
        addMessage('I apologize, but I\'m having trouble connecting right now. Please try again later or contact our support team for assistance.', 'bot');
    }
}

// Add predefined message
function askChatbot(message) {
    if (!isChatbotOpen) {
        openChatbot();
    }
    
    setTimeout(() => {
        if (chatbotInput) {
            chatbotInput.value = message;
            sendMessage();
        }
    }, 300);
}

// Add message to chat
function addMessage(message, sender) {
    if (!chatbotMessages) return;

    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('message-avatar');
    avatarDiv.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    
    // Handle different message types
    if (typeof message === 'string') {
        // Convert markdown-like formatting to HTML
        const formattedMessage = formatMessage(message);
        contentDiv.innerHTML = formattedMessage;
    } else {
        contentDiv.appendChild(message);
    }

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Format message with basic markdown support
function formatMessage(message) {
    return message
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>')
        .replace(/^\d+\.\s(.+)$/gm, '<li>$1</li>')
        .replace(/^-\s(.+)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
}

// Show typing indicator
function showTypingIndicator() {
    if (!chatbotMessages) return;

    isTyping = true;
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot-message', 'typing-indicator');
    typingDiv.id = 'typing-indicator';

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('message-avatar');
    avatarDiv.innerHTML = '<i class="fas fa-robot"></i>';

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';

    typingDiv.appendChild(avatarDiv);
    typingDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Add CSS for typing animation
    if (!document.getElementById('typing-styles')) {
        const style = document.createElement('style');
        style.id = 'typing-styles';
        style.textContent = `
            .typing-dots {
                display: flex;
                gap: 4px;
                padding: 8px 0;
            }
            .typing-dots span {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #6b7280;
                animation: typing 1.4s infinite ease-in-out;
            }
            .typing-dots span:nth-child(1) { animation-delay: 0s; }
            .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
            .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
            @keyframes typing {
                0%, 80%, 100% { opacity: 0.4; transform: scale(0.8); }
                40% { opacity: 1; transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Hide typing indicator
function hideTypingIndicator() {
    isTyping = false;
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Gemini API Integration
async function getGeminiResponse(message) {
    const apiKey = CONFIG?.api?.gemini?.apiKey || 'AIzaSyDOP9GWh8Ju5v2g0oC9t0vy3Nj4D07r8QQ';
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';
    
    const careerPrompt = `You are JobBuddy, an expert AI career counselor specializing in guiding university graduates. 
    
Context: The user is seeking career guidance. Please provide comprehensive, detailed, and actionable advice.

Guidelines:
- Focus on career paths, job opportunities, skills development, and practical advice
- Include salary ranges, company suggestions, and learning roadmaps when relevant  
- Be encouraging and supportive while being realistic
- Use emojis and formatting to make responses engaging
- Provide specific, actionable steps the user can take
- If asked about technical skills, include current market-relevant technologies

User Question: ${message}

Please provide a detailed, helpful response focusing on career guidance.`;

    try {
        const response = await fetch(`${endpoint}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: careerPrompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 1000,
                }
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('No response content from API');
        }

    } catch (error) {
        console.error('Gemini API Error:', error);
        
        // Fallback to local responses for common questions
        return getFallbackResponse(message);
    }
}

// Fallback responses when API is unavailable
function getFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('cse') || lowerMessage.includes('computer science')) {
        return `🎓 **Great question! With a BSc in Computer Science Engineering, you have numerous exciting career paths:**

💻 **Software Development:**
- Frontend Developer (React, Vue, Angular) - $65k-$120k
- Backend Developer (Node.js, Python, Java) - $70k-$130k  
- Full-Stack Developer - $75k-$140k
- Mobile App Developer (React Native, Flutter) - $70k-$135k

🚀 **Specialized Roles:**
- AI/ML Engineer - $90k-$180k
- Data Scientist - $85k-$160k
- DevOps Engineer - $80k-$150k
- Cybersecurity Specialist - $75k-$145k

📈 **Getting Started:**
1. Build a strong portfolio with personal projects
2. Learn relevant frameworks and technologies
3. Practice coding challenges on LeetCode
4. Network with professionals in your field

Would you like detailed guidance on any specific career path?`;
    }

    if (lowerMessage.includes('software') || lowerMessage.includes('programming')) {
        return `💻 **Software Development Career Guide:**

🎯 **Popular Career Paths:**
- Frontend Development: User interfaces with React, Vue, Angular
- Backend Development: Server-side logic with Node.js, Python, Java
- Mobile Development: iOS/Android apps with React Native, Flutter
- DevOps: Infrastructure and deployment automation

📚 **Learning Roadmap:**
1. Master one programming language (JavaScript, Python, Java)
2. Learn web basics: HTML, CSS, JavaScript
3. Choose a framework: React, Angular, or Vue
4. Backend: Node.js, Express, databases
5. Tools: Git, VS Code, Docker basics

💼 **Top Companies:** Google, Microsoft, Amazon, Apple, Stripe, Airbnb

Need specific guidance on any technology?`;
    }

    return `🤖 **I'm here to help with your career questions!**

I can provide detailed guidance on:

🎯 **Career Exploration:**
- Computer Science & Software Engineering
- AI/ML and Data Science  
- Business, Marketing & MBA paths
- Design (UI/UX, Graphic) careers
- Remote work opportunities

💼 **Job Search Help:**
- Resume optimization
- Interview preparation
- Best job platforms
- Networking strategies

📚 **Skill Development:**
- Learning roadmaps
- Certification recommendations
- Portfolio building

**Try asking me:**
- "What jobs can I get with a [your degree] degree?"
- "How to prepare for [specific role]?"
- "Best companies for [field] careers?"

What would you like to explore? I'm here to provide comprehensive career guidance!`;
}

// Utility Functions
function showLoading() {
    if (loadingOverlay) {
        loadingOverlay.classList.add('active');
    }
}

function hideLoading() {
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

// Performance monitoring
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
});

// Accessibility enhancements
document.addEventListener('keydown', function(e) {
    // Escape key closes chatbot
    if (e.key === 'Escape' && isChatbotOpen) {
        closeChatbot();
    }
    
    // Enter key opens chatbot when toggle is focused
    if (e.key === 'Enter' && document.activeElement === chatbotToggle) {
        openChatbot();
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatMessage,
        getGeminiResponse,
        addMessage
    };
}
