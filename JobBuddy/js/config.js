// Configuration file for JobBuddy
// This file contains settings and configurations for the application

const CONFIG = {
    // Application Information
    app: {
        name: 'JobBuddy',
        version: '1.0.0',
        description: 'AI-Powered Career Guidance Platform for University Graduates',
        author: 'JobBuddy Team',
        year: 2025
    },

    // API Configuration (for future integrations)
    api: {
        // Gemini API Configuration
        gemini: {
            apiKey: 'AIzaSyDOP9GWh8Ju5v2g0oC9t0vy3Nj4D07r8QQ',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
            model: 'gemini-2.0-flash-exp',
            maxTokens: 1000,
            temperature: 0.7
        },

        // OpenAI API Configuration (backup - uncomment when ready to integrate)
        // openai: {
        //     endpoint: 'https://api.openai.com/v1/chat/completions',
        //     model: 'gpt-3.5-turbo',
        //     maxTokens: 1000,
        //     temperature: 0.7
        // },

        // Job Board APIs (for future integration)
        // jobBoards: {
        //     indeed: {
        //         endpoint: 'https://api.indeed.com/ads/apisearch',
        //         format: 'json'
        //     },
        //     linkedin: {
        //         endpoint: 'https://api.linkedin.com/v2/jobSearch'
        //     }
        // },

        // Rate limiting
        rateLimit: {
            chatbotMessages: 50, // Max messages per session
            requestsPerMinute: 10
        }
    },

    // UI Configuration
    ui: {
        animations: {
            duration: 300, // Animation duration in ms
            easing: 'ease-out'
        },
        chatbot: {
            maxMessages: 100, // Max messages to keep in memory
            typingDelay: 1000, // Min typing indicator delay
            maxTypingDelay: 3000 // Max typing indicator delay
        },
        responsive: {
            mobileBreakpoint: 768,
            tabletBreakpoint: 1024
        }
    },

    // Career Categories Configuration
    careerCategories: [
        {
            id: 'software',
            name: 'Software Development',
            icon: 'fas fa-code',
            description: 'Full-stack, Mobile, AI/ML, DevOps, and more',
            popularRoles: [
                'Frontend Developer',
                'Backend Developer',
                'Mobile App Developer',
                'AI/ML Engineer'
            ],
            averageSalary: '$70,000 - $120,000',
            growthRate: 'High',
            tags: ['programming', 'technology', 'software', 'development']
        },
        {
            id: 'marketing',
            name: 'Marketing & Sales',
            icon: 'fas fa-bullhorn',
            description: 'Digital marketing, Content, Sales, and Business Development',
            popularRoles: [
                'Digital Marketer',
                'Content Creator',
                'Sales Executive',
                'Business Analyst'
            ],
            averageSalary: '$45,000 - $85,000',
            growthRate: 'Medium',
            tags: ['marketing', 'sales', 'business', 'content']
        },
        {
            id: 'design',
            name: 'Design & Creative',
            icon: 'fas fa-palette',
            description: 'UI/UX, Graphic Design, Product Design, and Creative Direction',
            popularRoles: [
                'UI/UX Designer',
                'Graphic Designer',
                'Product Designer',
                'Creative Director'
            ],
            averageSalary: '$50,000 - $95,000',
            growthRate: 'Medium',
            tags: ['design', 'creative', 'ui', 'ux', 'graphics']
        },
        {
            id: 'data',
            name: 'Data & Analytics',
            icon: 'fas fa-chart-bar',
            description: 'Data Science, Business Intelligence, and Analytics',
            popularRoles: [
                'Data Scientist',
                'Data Analyst',
                'Business Intelligence',
                'Research Analyst'
            ],
            averageSalary: '$65,000 - $110,000',
            growthRate: 'High',
            tags: ['data', 'analytics', 'science', 'intelligence']
        },
        {
            id: 'finance',
            name: 'Finance & Consulting',
            icon: 'fas fa-chart-line',
            description: 'Financial Analysis, Investment Banking, and Management Consulting',
            popularRoles: [
                'Financial Analyst',
                'Investment Banker',
                'Management Consultant',
                'Risk Analyst'
            ],
            averageSalary: '$60,000 - $130,000',
            growthRate: 'Medium',
            tags: ['finance', 'consulting', 'banking', 'investment']
        },
        {
            id: 'healthcare',
            name: 'Healthcare & Life Sciences',
            icon: 'fas fa-heartbeat',
            description: 'Medical, Pharmaceutical, Biotech, and Health Tech',
            popularRoles: [
                'Healthcare Analyst',
                'Biomedical Engineer',
                'Pharmaceutical Sales',
                'Health Tech Specialist'
            ],
            averageSalary: '$55,000 - $100,000',
            growthRate: 'High',
            tags: ['healthcare', 'medical', 'biotech', 'pharmaceutical']
        }
    ],

    // Job Platforms Configuration
    jobPlatforms: [
        {
            name: 'LinkedIn',
            type: 'Professional Network',
            url: 'https://linkedin.com/jobs',
            description: 'Professional networking and job opportunities',
            focusAreas: ['all', 'networking', 'professional'],
            premium: false
        },
        {
            name: 'Indeed',
            type: 'Job Board',
            url: 'https://indeed.com',
            description: 'World\'s largest job search engine',
            focusAreas: ['all', 'general'],
            premium: false
        },
        {
            name: 'RemoteOK',
            type: 'Remote Work',
            url: 'https://remoteok.io',
            description: 'Remote work opportunities worldwide',
            focusAreas: ['remote', 'technology'],
            premium: false
        },
        {
            name: 'AngelList',
            type: 'Startup Focus',
            url: 'https://angel.co',
            description: 'Startup jobs and equity opportunities',
            focusAreas: ['startup', 'technology', 'equity'],
            premium: false
        },
        {
            name: 'Stack Overflow',
            type: 'Tech Focus',
            url: 'https://stackoverflow.com/jobs',
            description: 'Developer jobs and tech careers',
            focusAreas: ['technology', 'development', 'programming'],
            premium: false
        },
        {
            name: 'Glassdoor',
            type: 'Company Research',
            url: 'https://glassdoor.com',
            description: 'Company reviews and salary insights',
            focusAreas: ['research', 'salary', 'reviews'],
            premium: false
        }
    ],

    // Learning Resources Configuration
    learningResources: {
        programming: [
            { name: 'freeCodeCamp', url: 'https://freecodecamp.org', type: 'free' },
            { name: 'Codecademy', url: 'https://codecademy.com', type: 'freemium' },
            { name: 'LeetCode', url: 'https://leetcode.com', type: 'freemium' }
        ],
        design: [
            { name: 'Coursera UX Design', url: 'https://coursera.org', type: 'paid' },
            { name: 'Adobe Creative Suite', url: 'https://adobe.com', type: 'paid' },
            { name: 'Figma Academy', url: 'https://figma.com', type: 'free' }
        ],
        business: [
            { name: 'Khan Academy', url: 'https://khanacademy.org', type: 'free' },
            { name: 'Coursera Business', url: 'https://coursera.org', type: 'freemium' },
            { name: 'edX Business', url: 'https://edx.org', type: 'freemium' }
        ]
    },

    // Analytics Configuration (for future use)
    analytics: {
        enabled: false, // Set to true when ready to implement
        // google: {
        //     trackingId: 'GA_TRACKING_ID'
        // },
        events: {
            chatbotInteraction: 'chatbot_interaction',
            categoryExploration: 'category_exploration',
            resourceAccess: 'resource_access'
        }
    },

    // Feature Flags
    features: {
        chatbot: true,
        careerAssessment: false, // Future feature
        resumeUpload: false, // Future feature
        jobApplicationTracking: false, // Future feature
        mentorshipMatching: false, // Future feature
        salaryInsights: false // Future feature
    },

    // Error Messages
    messages: {
        errors: {
            chatbotUnavailable: 'The career assistant is currently unavailable. Please try again later.',
            networkError: 'Network connection error. Please check your internet connection.',
            generalError: 'Something went wrong. Please refresh the page and try again.'
        },
        success: {
            messageSent: 'Message sent successfully!',
            feedbackSubmitted: 'Thank you for your feedback!'
        }
    },

    // Development Settings
    development: {
        debug: false, // Set to true for development
        mockDelay: 1500, // Simulate API delay in milliseconds
        enableLogging: false
    }
};

// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
