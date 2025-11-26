#!/bin/bash

# Quick Start Script for Playwright TypeScript Project
# This script sets up and runs the Playwright test framework

echo "🚀 Playwright TypeScript Test Framework Setup"
echo "============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

echo "✅ Node.js $(node --version) found"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Install browsers
echo "🌐 Installing Playwright browsers..."
npx playwright install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install browsers"
    exit 1
fi

echo "✅ Browsers installed"
echo ""

# Show available commands
echo "📋 Available Commands:"
echo "-------------------"
echo "npm test                 - Run all tests in headless mode"
echo "npm run test:headed      - Run tests with visible browser"
echo "npm run test:debug       - Run with Playwright Inspector"
echo "npm run test:ui          - Run with interactive UI mode"
echo "npm run test:headless    - Run all projects in headless mode"
echo "npm run codegen          - Generate test code by recording"
echo ""

# Show project structure
echo "📁 Project Structure:"
echo "------------------"
tree -L 2 -I 'node_modules' . || find . -not -path '*/node_modules/*' -type d -maxdepth 2 | head -20

echo ""
echo "✅ Setup complete! Ready to run tests."
echo ""
echo "Quick start:"
echo "  1. Run 'npm test' to execute tests in headless mode"
echo "  2. Run 'npm run test:headed' to see the browser"
echo "  3. Check 'test-results/results.json' for detailed test results"
echo ""
