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
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Prevent empty messages
    chatbotInput.addEventListener('input', function() {
        const hasText = this.value.trim().length > 0;
        sendButton.disabled = !hasText;
    });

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
        if (isChatbotOpen && !chatbotWidget.contains(e.target) && !chatbotToggle.contains(e.target)) {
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
    chatbotWidget.classList.add('active');
    chatbotToggle.style.display = 'none';
    isChatbotOpen = true;
    
    // Focus on input for better UX
    setTimeout(() => {
        chatbotInput.focus();
    }, 300);
}

function closeChatbot() {
    chatbotWidget.classList.remove('active');
    chatbotToggle.style.display = 'flex';
    isChatbotOpen = false;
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
    sendButton.disabled = true;

    // Show typing indicator
    showTypingIndicator();

    try {
        // Simulate AI response (replace with actual API call)
        const response = await getAIResponse(message);
        hideTypingIndicator();
        addMessage(response, 'bot');
    } catch (error) {
        hideTypingIndicator();
        addMessage('I apologize, but I\'m having trouble connecting right now. Please try again later or contact our support team for assistance.', 'bot');
        console.error('Chatbot error:', error);
    }
}

// Add predefined message
function askChatbot(message) {
    if (!isChatbotOpen) {
        openChatbot();
    }
    
    setTimeout(() => {
        chatbotInput.value = message;
        sendMessage();
    }, 300);
}

// Add message to chat
function addMessage(message, sender) {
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

// AI Response System (Simplified and Robust)
async function getAIResponse(message) {
    try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

        const lowerMessage = message.toLowerCase();
        
        // CSE and Computer Science responses
        if (lowerMessage.includes('cse') || lowerMessage.includes('computer science') || lowerMessage.includes('bsc')) {
            return "🎓 Great question! With a BSc in Computer Science Engineering, you have numerous exciting career paths:\n\n💻 Software Development:\n- Frontend Developer (React, Vue, Angular) - $65k-$120k\n- Backend Developer (Node.js, Python, Java) - $70k-$130k\n- Full-Stack Developer - $75k-$140k\n- Mobile App Developer - $70k-$135k\n\n🚀 Specialized Roles:\n- AI/ML Engineer - $90k-$180k\n- Data Scientist - $85k-$160k\n- DevOps Engineer - $80k-$150k\n- Cybersecurity Specialist - $75k-$145k\n\n📈 Getting Started:\n1. Build a strong portfolio with personal projects\n2. Learn relevant frameworks and technologies\n3. Practice coding challenges on LeetCode\n4. Network with professionals in your field\n\nWould you like detailed guidance on any specific career path?";
        }

        // Software preparation and programming
        if (lowerMessage.includes('software') || lowerMessage.includes('programming') || lowerMessage.includes('development')) {
            return "💻 Software Development Career Guide:\n\n🎯 Popular Career Paths:\n- Frontend Development: User interfaces with React, Vue, Angular\n- Backend Development: Server-side logic with Node.js, Python, Java\n- Mobile Development: iOS/Android apps with React Native, Flutter\n- DevOps: Infrastructure and deployment automation\n\n📚 Learning Roadmap:\n1. Master one programming language (JavaScript, Python, Java)\n2. Learn web basics: HTML, CSS, JavaScript\n3. Choose a framework: React, Angular, or Vue\n4. Backend: Node.js, Express, databases\n5. Tools: Git, VS Code, Docker basics\n\n💼 Top Companies: Google, Microsoft, Amazon, Apple, Stripe, Airbnb\n\nNeed specific guidance on any technology?";
        }

        // AI and Machine Learning
        if (lowerMessage.includes('ai') || lowerMessage.includes('machine learning') || lowerMessage.includes('data science')) {
            return "🤖 AI/ML Career Opportunities:\n\n🎯 High-Demand Roles:\n- Machine Learning Engineer - $90k-$180k\n- Data Scientist - $85k-$160k\n- AI Research Scientist - $100k-$200k\n- Computer Vision Engineer - $95k-$170k\n\n📚 Essential Skills:\n- Programming: Python, R, SQL\n- Math: Statistics, Linear Algebra\n- ML Libraries: TensorFlow, PyTorch, scikit-learn\n- Data Tools: pandas, numpy, matplotlib\n- Cloud: AWS, Google Cloud, Azure\n\n🚀 Learning Path:\n1. Python programming + Math basics\n2. ML fundamentals\n3. Deep Learning with neural networks\n4. Specialization (Computer Vision, NLP)\n5. Build real-world projects\n\nWant specific guidance on any AI specialty?";
        }

        // Marketing and Business
        if (lowerMessage.includes('marketing') || lowerMessage.includes('business') || lowerMessage.includes('mba')) {
            return "💼 Business & Marketing Career Guide:\n\n🎯 Popular Career Paths:\n- Digital Marketing Manager - $45k-$85k\n- Business Analyst - $55k-$95k\n- Management Consultant - $70k-$150k\n- Product Manager - $80k-$140k\n- Sales Executive - $45k-$120k + commission\n\n📚 Key Skills:\n- Digital Marketing: SEO, SEM, Social Media\n- Analytics: Google Analytics, Data Analysis\n- Business: Strategy, Operations, Project Management\n- Communication: Presentation, Negotiation\n\n🚀 Getting Started:\n1. Learn digital marketing fundamentals\n2. Get certified (Google Ads, HubSpot)\n3. Build a personal brand online\n4. Practice with real campaigns\n5. Network through LinkedIn\n\nNeed help with a specific business area?";
        }

        // Design careers
        if (lowerMessage.includes('design') || lowerMessage.includes('ui') || lowerMessage.includes('ux')) {
            return "🎨 Design Career Opportunities:\n\n🎯 Creative Career Paths:\n- UI/UX Designer - $55k-$110k\n- Graphic Designer - $40k-$75k\n- Product Designer - $70k-$130k\n- Web Designer - $45k-$85k\n\n🛠️ Essential Tools:\n- Design: Figma, Sketch, Adobe Creative Suite\n- Prototyping: InVision, Principle, Framer\n- Code: Basic HTML/CSS, JavaScript\n\n📚 Learning Path:\n1. Design fundamentals: Color, Typography, Layout\n2. UX Research: User personas, Journey mapping\n3. UI Design: Interface design, Design systems\n4. Prototyping: Interactive mockups\n5. Portfolio: 3-5 case studies\n\nWant specific guidance on UI/UX or graphic design?";
        }

        // Remote work and job platforms
        if (lowerMessage.includes('remote') || lowerMessage.includes('platform') || lowerMessage.includes('job search')) {
            return "🌐 Remote Work & Job Search Guide:\n\n🔍 Best Remote Job Platforms:\n- General: RemoteOK, We Work Remotely, Remote.co\n- Tech: AngelList, Stack Overflow Jobs, GitHub Jobs\n- Freelance: Upwork, Freelancer, Toptal\n- Corporate: LinkedIn, Indeed, Glassdoor\n\n💡 Remote Work Tips:\n1. Home Office: Dedicated workspace, good internet\n2. Communication: Slack, Zoom proficiency\n3. Time Management: Self-discipline, boundaries\n4. Skills: Written communication, independence\n\n📝 Job Search Strategy:\n1. Optimize LinkedIn profile\n2. Tailor resume to job descriptions\n3. Build online portfolio\n4. Network with industry professionals\n5. Professional follow-up\n\nNeed help with resume optimization or interview prep?";
        }

        // Interview and career preparation
        if (lowerMessage.includes('interview') || lowerMessage.includes('prepare') || lowerMessage.includes('tips')) {
            return "🎯 Interview Preparation & Career Tips:\n\n📝 Interview Preparation:\n1. Research: Company background, values, recent news\n2. Practice: Common questions, technical challenges\n3. STAR Method: Situation, Task, Action, Result\n4. Questions: Prepare thoughtful questions about role\n5. Mock Interviews: Practice with friends or online\n\n💼 Common Interview Questions:\n- Tell me about yourself\n- Why do you want this role?\n- What are your strengths/weaknesses?\n- Describe a challenging project\n- Where do you see yourself in 5 years?\n\n🚀 Career Success Tips:\n1. Continuous Learning: Stay updated with trends\n2. Networking: Build professional relationships\n3. Personal Brand: Strong online presence\n4. Mentorship: Find mentors in your field\n5. Goal Setting: Clear objectives\n\nNeed help with specific interview questions?";
        }

        // Default response for any other career question
        return "🤖 I'm here to help with your career questions!\n\nI can provide detailed guidance on:\n\n🎯 Career Exploration:\n- Specific career paths for your background\n- Industry trends and opportunities\n- Salary expectations and growth potential\n- Skills needed for target roles\n\n💼 Job Search Help:\n- Resume and portfolio optimization\n- Interview preparation strategies\n- Best job platforms and networking\n- Professional branding tips\n\n📚 Skill Development:\n- Learning roadmaps for specific careers\n- Certification recommendations\n- Project ideas for portfolio building\n- Technical skill development\n\n🔥 Popular Topics I Cover:\n- Computer Science & Software Engineering\n- AI/ML and Data Science\n- Business, Marketing & MBA paths\n- Design (UI/UX, Graphic) careers\n- Remote work and freelancing\n- Interview prep and salary negotiation\n\nTry asking me:\n- 'What jobs can I get with a [your degree] degree?'\n- 'How to prepare for [specific role]?'\n- 'Best companies for [field] careers?'\n\nWhat would you like to explore? I'm here to provide comprehensive career guidance!";

    } catch (error) {
        console.error('Error in getAIResponse:', error);
        return "I'm here to help with your career questions! Please try asking me about:\n\n- Career paths for your degree/background\n- Job search strategies and tips\n- Interview preparation\n- Skill development recommendations\n- Industry insights and salary information\n\nWhat specific career topic would you like to explore?";
    }
}
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const lowerMessage = message.toLowerCase();
    
    // Career path responses
    if (lowerMessage.includes('cse') || lowerMessage.includes('computer science') || lowerMessage.includes('bsc')) {
        return `Great question! With a BSc in Computer Science Engineering, you have numerous exciting career paths:

**Software Development:**
- Frontend Developer (React, Vue, Angular)
- Backend Developer (Node.js, Python, Java)
- Full-Stack Developer
- Mobile App Developer (React Native, Flutter)

**Specialized Roles:**
- AI/ML Engineer
- Data Scientist
- DevOps Engineer
- Cybersecurity Specialist
- Cloud Solutions Architect

**Emerging Fields:**
- Blockchain Developer
- IoT Developer
- AR/VR Developer
- Game Developer

**Getting Started:**
1. Build a strong portfolio with personal projects
2. Contribute to open-source projects
3. Learn relevant frameworks and technologies
4. Practice coding challenges on platforms like LeetCode
5. Network with professionals in your target field

Would you like specific guidance on any of these paths?`;
    }

    // Software engineering preparation
    if (lowerMessage.includes('software engineer') || lowerMessage.includes('software development') || lowerMessage.includes('prepare')) {
        return `Here's a comprehensive preparation roadmap for software engineering roles:

**Technical Skills:**
- **Programming Languages:** Master at least one (Python, Java, JavaScript, C++)
- **Data Structures & Algorithms:** Essential for technical interviews
- **System Design:** Learn scalable architecture principles
- **Version Control:** Git and GitHub proficiency
- **Databases:** SQL and NoSQL databases

**Practical Experience:**
- Build 3-5 substantial projects showcasing different skills
- Contribute to open-source projects
- Complete coding challenges (LeetCode, HackerRank)
- Create a professional GitHub profile

**Interview Preparation:**
- Practice coding problems daily (30-60 minutes)
- Study system design fundamentals
- Prepare for behavioral questions using STAR method
- Mock interviews with peers or platforms like Pramp

**Timeline (3-6 months):**
1. **Month 1-2:** Strengthen programming fundamentals
2. **Month 3-4:** Build projects and learn frameworks
3. **Month 5-6:** Interview preparation and job applications

Need help with any specific area?`;

    // Remote job platforms
    if (lowerMessage.includes('remote') || lowerMessage.includes('job platform') || lowerMessage.includes('suggest')) {
        return `Here are the best remote job platforms categorized by focus:

**General Remote Work:**
- **RemoteOK** - Global remote opportunities
- **We Work Remotely** - Largest remote work community
- **Remote.co** - Curated remote job listings
- **FlexJobs** - Vetted flexible and remote positions

**Tech-Focused:**
- **AngelList** - Startup and tech company jobs
- **Stack Overflow Jobs** - Developer-focused positions
- **GitHub Jobs** - Tech roles from top companies
- **Dice** - IT and tech professional jobs

**Freelance/Contract:**
- **Upwork** - Freelance projects and long-term contracts
- **Toptal** - Elite freelance network
- **Freelancer.com** - Global freelance marketplace
- **Fiverr** - Service-based freelance work

**Company-Specific:**
- **LinkedIn Jobs** - Filter for remote opportunities
- **Indeed** - Use "remote" location filter
- **Glassdoor** - Company research + remote jobs

**Tips for Remote Job Success:**
1. Tailor your resume for remote work
2. Highlight communication and self-management skills
3. Create a professional home office setup
4. Network in remote work communities

Which field are you targeting for remote work?`;
    }

    // Career interests and strengths
    if (lowerMessage.includes('assess') || lowerMessage.includes('interest') || lowerMessage.includes('strength')) {
        return `Let's assess your career interests and strengths! Answer these questions to discover your ideal path:

**Skills Assessment:**
1. **Technical vs. Creative:** Do you prefer logical problem-solving or creative expression?
2. **People vs. Data:** Do you energize from working with people or analyzing data?
3. **Leading vs. Supporting:** Do you prefer leading projects or being a key contributor?

**Interest Areas:**
- **Technology:** Programming, AI, cybersecurity, data analysis
- **Business:** Strategy, marketing, sales, operations
- **Creative:** Design, content creation, media, arts
- **Healthcare:** Medical tech, research, patient care
- **Finance:** Analysis, investment, risk management

**Work Style Preferences:**
- Remote vs. in-office
- Team collaboration vs. independent work
- Structured vs. flexible environment
- Stability vs. dynamic challenges

**Quick Self-Assessment:**
Rate your interest (1-5) in:
- Problem-solving with code
- Creating visual designs
- Analyzing business data
- Managing teams/projects
- Helping others succeed

Based on your responses, I can suggest specific career paths and development strategies. What resonates most with you?`;
    }

    // Skills for specific careers
    if (lowerMessage.includes('skill') || lowerMessage.includes('learn') || lowerMessage.includes('ui/ux') || lowerMessage.includes('design')) {
        return `For UI/UX Design success, here are the essential skills to develop:

**Core Design Skills:**
- **Design Principles:** Color theory, typography, layout, hierarchy
- **User Research:** Interviews, surveys, persona development
- **Wireframing & Prototyping:** Low to high-fidelity designs
- **Information Architecture:** Site maps, user flows

**Technical Tools:**
- **Design Software:** Figma, Adobe XD, Sketch
- **Prototyping:** InVision, Principle, Framer
- **Collaboration:** Miro, FigJam for brainstorming
- **Basic Frontend:** HTML, CSS understanding helpful

**UX Research Methods:**
- User interviews and testing
- A/B testing and analytics
- Journey mapping
- Accessibility standards (WCAG)

**Soft Skills:**
- Communication and presentation
- Empathy and user advocacy
- Problem-solving mindset
- Collaboration with developers

**Learning Path (6-month plan):**
1. **Month 1-2:** Design fundamentals and Figma mastery
2. **Month 3-4:** Build portfolio projects
3. **Month 5-6:** User research and testing practice

**Portfolio Projects to Build:**
- Mobile app redesign
- E-commerce website
- Dashboard design
- Accessibility improvement case study

Want specific resources for any of these areas?`;
    }

    // Data science career
    if (lowerMessage.includes('data scientist') || lowerMessage.includes('data science')) {
        return `Here's your roadmap to becoming a Data Scientist:

**Essential Technical Skills:**
- **Programming:** Python (pandas, numpy, scikit-learn) or R
- **Statistics:** Hypothesis testing, regression, probability
- **Machine Learning:** Supervised/unsupervised learning algorithms
- **Data Visualization:** Matplotlib, Seaborn, Plotly, Tableau
- **SQL:** Database querying and data manipulation

**Mathematics Foundation:**
- Linear algebra and calculus
- Statistical inference
- Probability distributions
- Optimization methods

**Tools & Technologies:**
- **Jupyter Notebooks** for analysis
- **Git** for version control
- **Cloud Platforms:** AWS, GCP, Azure
- **Big Data:** Spark, Hadoop (for large datasets)

**Domain Knowledge:**
Choose a specialization:
- **Business Analytics:** Marketing, finance, operations
- **Healthcare:** Bioinformatics, medical research
- **Technology:** Product analytics, recommendation systems
- **Finance:** Risk modeling, algorithmic trading

**Project Portfolio Ideas:**
1. Predictive modeling project
2. Data visualization dashboard
3. A/B testing analysis
4. Time series forecasting
5. Natural language processing project

**Career Progression:**
Entry Level → Junior Data Scientist → Senior Data Scientist → Lead/Manager

Ready to dive deeper into any specific area?`;
    }

    // Finance careers
    if (lowerMessage.includes('finance') || lowerMessage.includes('entry-level finance') || lowerMessage.includes('financial')) {
        return `Entry-level finance careers offer diverse opportunities:

**Popular Entry-Level Roles:**

**1. Financial Analyst**
- Analyze financial data and create reports
- Support budgeting and forecasting
- Salary: $55,000-$70,000
- Growth: Senior Analyst → Finance Manager

**2. Investment Banking Analyst**
- Support M&A, IPOs, and capital raising
- Financial modeling and valuation
- Salary: $85,000-$150,000 (demanding hours)
- Growth: Associate → VP → Director

**3. Corporate Finance Associate**
- Capital structure analysis
- Investment evaluation
- Budget planning and variance analysis
- Growth: Senior Associate → Finance Manager

**4. Risk Analyst**
- Assess financial and operational risks
- Develop risk mitigation strategies
- Regulatory compliance support

**Required Skills:**
- **Technical:** Excel mastery, financial modeling
- **Software:** Bloomberg, Capital IQ, SQL
- **Knowledge:** Accounting principles, valuation methods
- **Certifications:** CFA, FRM (valuable but not required initially)

**Preparation Steps:**
1. Master Excel and financial modeling
2. Learn accounting fundamentals
3. Build financial analysis projects
4. Network through finance clubs and LinkedIn
5. Consider finance internships

**Top Employers:**
- Investment banks (Goldman Sachs, JP Morgan)
- Consulting firms (McKinsey, BCG, Bain)
- Corporate finance departments
- Asset management firms

Which finance area interests you most?`;
    }

    // Healthcare careers
    if (lowerMessage.includes('healthcare') || lowerMessage.includes('health tech') || lowerMessage.includes('medical')) {
        return `Healthcare offers exciting career opportunities, especially with technology integration:

**Healthcare Technology Roles:**

**1. Healthcare Data Analyst**
- Analyze patient outcomes and operational efficiency
- Work with Electronic Health Records (EHR)
- Salary: $60,000-$80,000

**2. Health Informatics Specialist**
- Bridge healthcare and technology
- Implement and optimize health IT systems
- Salary: $70,000-$95,000

**3. Biomedical Engineer**
- Design medical devices and equipment
- Improve healthcare technology solutions
- Salary: $75,000-$100,000

**4. Clinical Research Coordinator**
- Manage clinical trials and research studies
- Ensure regulatory compliance
- Salary: $45,000-$65,000

**Healthcare Business Roles:**
- Healthcare Consultant
- Medical Device Sales
- Health Insurance Analyst
- Hospital Administration

**Required Skills:**
- Understanding of healthcare systems
- HIPAA and regulatory knowledge
- Data analysis and statistics
- Communication with medical professionals

**Industry Growth Areas:**
- Telemedicine platforms
- AI in diagnostics
- Wearable health technology
- Population health management
- Digital therapeutics

**Getting Started:**
1. Learn healthcare terminology and systems
2. Gain experience through healthcare internships
3. Consider healthcare-focused certifications
4. Network with healthcare professionals
5. Volunteer in healthcare settings

**Top Companies:**
- Epic Systems, Cerner (Health IT)
- Johnson & Johnson, Medtronic (Medical Devices)
- UnitedHealth, Anthem (Health Insurance)

What specific healthcare area interests you?`;
    }

    // Portfolio building
    if (lowerMessage.includes('portfolio') || lowerMessage.includes('impressive portfolio')) {
        return `Here's how to build an impressive portfolio that stands out:

**Portfolio Essentials:**

**1. Choose the Right Platform**
- **Developers:** GitHub + personal website
- **Designers:** Behance, Dribbble, or custom site
- **General:** LinkedIn + portfolio website

**2. Project Selection (3-5 strong projects)**
- Diverse skills demonstration
- Increasing complexity
- Real-world problem solving
- Personal passion projects

**3. Project Documentation**
- **Problem Statement:** What challenge did you solve?
- **Process:** Your approach and methodology
- **Technologies Used:** Tools and frameworks
- **Results:** Measurable outcomes and impact
- **Lessons Learned:** Growth and insights

**Portfolio Projects by Field:**

**Software Development:**
- Full-stack web application
- Mobile app with API integration
- Data visualization dashboard
- Algorithm implementation
- Open-source contribution

**Design:**
- App/website redesign case study
- Branding project
- User research case study
- Accessibility improvement
- Design system creation

**Data Science:**
- Predictive modeling project
- Data storytelling with visualizations
- A/B testing analysis
- Machine learning application
- Business intelligence dashboard

**Portfolio Best Practices:**
1. **Quality over Quantity:** 3 excellent projects > 10 mediocre ones
2. **Tell Stories:** Explain your thought process
3. **Show Impact:** Quantify results when possible
4. **Keep Updated:** Regular maintenance and improvements
5. **Mobile Friendly:** Ensure accessibility across devices

**Common Mistakes to Avoid:**
- Tutorial projects without customization
- No explanation of your role
- Broken links or outdated content
- Poor visual presentation
- Missing contact information

Need help with projects for your specific field?`;
    }

    // Job search strategies
    if (lowerMessage.includes('job search') || lowerMessage.includes('search strategies') || lowerMessage.includes('application')) {
        return `Effective job search strategies for today's market:

**1. Strategic Application Approach**
- **Quality over Quantity:** 5-10 targeted applications > 50 generic ones
- **Company Research:** Understand culture, values, recent news
- **Role Alignment:** Match your skills to job requirements (70%+ match)

**2. Optimize Your Online Presence**
- **LinkedIn Profile:** Professional photo, compelling headline, keyword optimization
- **GitHub/Portfolio:** Showcase your best work
- **Personal Website:** Central hub for your professional brand

**3. Networking Strategy**
- **LinkedIn Outreach:** Connect with employees at target companies
- **Industry Events:** Conferences, meetups, virtual events
- **Alumni Networks:** Leverage university connections
- **Professional Communities:** Discord, Slack groups, Reddit

**4. Application Materials**
- **Resume:** ATS-optimized, quantified achievements
- **Cover Letter:** Customized for each role
- **Portfolio:** Relevant projects for the position

**5. Job Search Channels**
- **Company Websites:** Direct applications (higher success rate)
- **Professional Networks:** LinkedIn, industry-specific platforms
- **Recruitment Agencies:** Specialized headhunters
- **Employee Referrals:** Internal recommendations

**6. Interview Preparation**
- **Research:** Company, role, interviewer background
- **Practice:** Technical and behavioral questions
- **STAR Method:** Situation, Task, Action, Result
- **Questions to Ask:** Show genuine interest

**Timeline Strategy:**
- **Week 1-2:** Profile optimization and target company list
- **Week 3-6:** Active applications and networking
- **Week 7+:** Follow-ups and interview preparation

**Success Metrics to Track:**
- Application response rate (aim for 10-20%)
- Interview conversion rate
- Networking connections made
- Skill improvement progress

Want specific advice for your target role or industry?`;
    }

    // First job success
    if (lowerMessage.includes('first job') || lowerMessage.includes('succeed') || lowerMessage.includes('new role')) {
        return `Here's how to succeed in your first job and set yourself up for career growth:

**First 30 Days - Foundation Setting:**
- **Listen and Learn:** Understand company culture and processes
- **Ask Questions:** Better to ask than assume
- **Build Relationships:** Connect with teammates and stakeholders
- **Document Everything:** Take notes on processes and learnings
- **Set Up Systems:** Organize your workspace and workflow

**First 90 Days - Integration:**
- **Deliver Early Wins:** Complete initial projects successfully
- **Seek Feedback:** Regular check-ins with your manager
- **Understand Expectations:** Clarify success metrics
- **Find a Mentor:** Someone who can guide your growth
- **Learn the Business:** Understand how your role impacts company goals

**Long-term Success Strategies:**

**1. Professional Development**
- **Skill Building:** Stay current with industry trends
- **Certifications:** Pursue relevant credentials
- **Cross-functional Learning:** Understand other departments
- **Internal Training:** Take advantage of company programs

**2. Performance Excellence**
- **Goal Setting:** Clear, measurable objectives
- **Time Management:** Prioritize high-impact activities
- **Quality Focus:** Exceed expectations consistently
- **Proactive Communication:** Keep stakeholders informed

**3. Relationship Building**
- **Team Collaboration:** Be a reliable team player
- **Internal Networking:** Build connections across departments
- **External Networking:** Industry events and professional groups
- **Mentorship:** Both seeking and providing guidance

**4. Career Advancement**
- **Track Achievements:** Document your impact and contributions
- **Seek Stretch Assignments:** Volunteer for challenging projects
- **Express Ambitions:** Communicate career goals to your manager
- **Regular Reviews:** Proactive performance discussions

**Common First-Job Pitfalls to Avoid:**
- Trying to prove yourself too quickly
- Not asking for help when needed
- Neglecting work-life balance
- Focusing only on technical skills
- Not building relationships

**Career Growth Timeline:**
- **6 months:** Fully integrated and contributing
- **1 year:** Potential for expanded responsibilities
- **18-24 months:** Consider promotion or role enhancement

Ready to discuss any specific challenges you're anticipating?`;
    }

    // General career advice
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('career') || lowerMessage.includes('help')) {
        return `Hello! I'm your AI Career Assistant, and I'm here to help you navigate your professional journey. 

Here's how I can assist you:

**Career Exploration:**
- Discover career paths based on your background
- Understand different industry requirements
- Explore emerging job markets and trends

**Skill Development:**
- Identify skills needed for your target role
- Create personalized learning roadmaps
- Recommend courses and resources

**Job Search Support:**
- Optimize your resume and LinkedIn profile
- Practice interview preparation
- Develop effective job search strategies

**Industry Insights:**
- Get salary expectations and market trends
- Learn about company cultures and opportunities
- Understand remote work possibilities

**Popular Questions I Can Help With:**
- "What jobs can I get with my degree?"
- "How do I transition to [specific field]?"
- "What skills should I learn for [role]?"
- "How do I prepare for technical interviews?"
- "What are the best remote job platforms?"

What specific career topic would you like to explore today?`;
    }

    // Default response for unmatched queries
    return `I understand you're asking about "${message}". While I'd love to provide specific guidance on that topic, let me help you with what I do best:

**I can assist you with:**
- **Career Path Guidance:** Explore roles based on your background
- **Skill Development:** Learn what skills you need for target roles  
- **Job Search Strategy:** Effective techniques for finding opportunities
- **Interview Preparation:** Technical and behavioral interview tips
- **Industry Insights:** Salary ranges, company cultures, market trends
- **Remote Work:** Best platforms and strategies for remote opportunities

**Try asking me:**
- "What careers are available for [your field] graduates?"
- "How do I prepare for a [specific role] position?"
- "What skills do I need to learn for [target career]?"
- "What are the best job search strategies?"
- "How do I build an impressive portfolio?"

What specific career topic would you like to explore?`;
}

// Utility Functions
function showLoading() {
    loadingOverlay.classList.add('active');
}

function hideLoading() {
    loadingOverlay.classList.remove('active');
}

// Category card interactions
document.addEventListener('DOMContentLoaded', function() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
        });
    });
});

// Analytics and tracking (placeholder)
function trackUserInteraction(action, category) {
    // Placeholder for analytics tracking
    console.log(`User Action: ${action}, Category: ${category}`);
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    // You could send this to an error tracking service
});

// Performance monitoring
window.addEventListener('load', function() {
    // Track page load performance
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

// Browser compatibility checks
function checkBrowserSupport() {
    const unsupportedFeatures = [];
    
    if (!window.fetch) unsupportedFeatures.push('fetch API');
    if (!window.Promise) unsupportedFeatures.push('Promises');
    if (!Array.prototype.includes) unsupportedFeatures.push('Array.includes');
    
    if (unsupportedFeatures.length > 0) {
        console.warn('Unsupported browser features:', unsupportedFeatures);
        // You could show a browser upgrade message here
    }
}

// Initialize browser check
checkBrowserSupport();

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatMessage,
        getAIResponse,
        addMessage
    };
}
}
