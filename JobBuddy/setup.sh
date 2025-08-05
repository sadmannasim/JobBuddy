#!/bin/bash

# JobBuddy Setup Script
# This script helps you set up the JobBuddy project quickly

echo "🚀 JobBuddy Setup Script"
echo "========================="
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: Please run this script from the JobBuddy project directory"
    exit 1
fi

echo "✅ Found JobBuddy project files"
echo ""

# Check for Node.js (optional)
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js is installed: $NODE_VERSION"
    
    # Check for npm
    if command -v npm &> /dev/null; then
        NPM_VERSION=$(npm --version)
        echo "✅ npm is installed: $NPM_VERSION"
        
        # Ask if user wants to install dev dependencies
        echo ""
        read -p "🤔 Do you want to install development dependencies? (y/n): " -n 1 -r
        echo ""
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo "📦 Installing development dependencies..."
            npm install
            echo "✅ Dependencies installed successfully!"
        fi
    else
        echo "⚠️  npm not found. You can still use JobBuddy without it."
    fi
else
    echo "⚠️  Node.js not found. JobBuddy will work without it, but you'll miss development features."
fi

echo ""
echo "🌐 How to run JobBuddy:"
echo "======================="
echo ""

# Check for common local servers
if command -v python3 &> /dev/null; then
    echo "Option 1 (Python 3):"
    echo "  python3 -m http.server 8080"
    echo "  Then visit: http://localhost:8080"
    echo ""
fi

if command -v python &> /dev/null; then
    echo "Option 2 (Python 2):"
    echo "  python -m SimpleHTTPServer 8080"
    echo "  Then visit: http://localhost:8080"
    echo ""
fi

if command -v php &> /dev/null; then
    echo "Option 3 (PHP):"
    echo "  php -S localhost:8080"
    echo "  Then visit: http://localhost:8080"
    echo ""
fi

if command -v npm &> /dev/null && [ -f "package.json" ]; then
    echo "Option 4 (npm):"
    echo "  npm start"
    echo "  (Automatically opens in browser)"
    echo ""
fi

echo "Option 5 (Direct):"
echo "  Open index.html directly in your web browser"
echo ""

echo "🎯 Quick Start:"
echo "==============="
echo "1. Open the application in your browser"
echo "2. Click the robot icon to start the AI career assistant"
echo "3. Explore different career categories"
echo "4. Use the resources section for practical tools"
echo ""

echo "📚 Features to try:"
echo "==================="
echo "• Ask the AI: 'What jobs can I get with a BSc in CSE?'"
echo "• Explore the career roadmap section"
echo "• Check out job platforms for remote work"
echo "• Browse resume and interview resources"
echo ""

echo "🔧 Development:"
echo "==============="
if [ -f "package.json" ]; then
    echo "• npm run dev    - Start development server"
    echo "• npm run build  - Build for production"
    echo "• npm run lint   - Check code quality"
fi
echo "• Edit files in css/ and js/ directories"
echo "• Customize CONFIG object in js/config.js"
echo ""

echo "📖 Documentation:"
echo "=================="
echo "• Check README.md for detailed information"
echo "• Visit each section to understand the features"
echo "• Customize the AI responses in js/script.js"
echo ""

echo "✨ That's it! JobBuddy is ready to help with career guidance."
echo "   Happy job hunting! 🎉"
echo ""

# Try to automatically open the application
if command -v python3 &> /dev/null; then
    read -p "🚀 Start local server now? (y/n): " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🌐 Starting server on http://localhost:8080"
        echo "   Press Ctrl+C to stop the server"
        echo ""
        python3 -m http.server 8080
    fi
fi
