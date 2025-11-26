#!/bin/bash

# Verify Playwright Setup
# This script checks if everything is properly configured

echo "🔍 Playwright Setup Verification"
echo "=================================="
echo ""

ISSUES=0

# Check Node.js
echo "Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js $NODE_VERSION found"
else
    echo "❌ Node.js not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# Check npm
echo "Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm $NPM_VERSION found"
else
    echo "❌ npm not found"
    ISSUES=$((ISSUES+1))
fi

echo ""

# Check if node_modules exists
echo "Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules directory found"
    
    # Check for @playwright/test
    if [ -d "node_modules/@playwright" ]; then
        echo "✅ @playwright/test installed"
    else
        echo "⚠️  @playwright/test not found (run: npm install)"
        ISSUES=$((ISSUES+1))
    fi
else
    echo "⚠️  node_modules not found (run: npm install)"
    ISSUES=$((ISSUES+1))
fi

echo ""

# Check configuration files
echo "Checking configuration files..."
if [ -f "playwright.config.ts" ]; then
    echo "✅ playwright.config.ts exists"
else
    echo "❌ playwright.config.ts missing"
    ISSUES=$((ISSUES+1))
fi

if [ -f "tsconfig.json" ]; then
    echo "✅ tsconfig.json exists"
else
    echo "❌ tsconfig.json missing"
    ISSUES=$((ISSUES+1))
fi

if [ -f "package.json" ]; then
    echo "✅ package.json exists"
else
    echo "❌ package.json missing"
    ISSUES=$((ISSUES+1))
fi

echo ""

# Check test files
echo "Checking test files..."
TEST_COUNT=$(find tests -name "*.spec.ts" 2>/dev/null | wc -l)
if [ $TEST_COUNT -gt 0 ]; then
    echo "✅ Found $TEST_COUNT test file(s)"
else
    echo "⚠️  No test files found in tests/ directory"
fi

echo ""

# Check reporter
echo "Checking custom reporter..."
if [ -f "reporters/json-reporter.ts" ]; then
    echo "✅ json-reporter.ts exists"
else
    echo "❌ json-reporter.ts missing"
    ISSUES=$((ISSUES+1))
fi

echo ""

# Check documentation
echo "Checking documentation..."
if [ -f "README.md" ]; then
    echo "✅ README.md exists"
fi

if [ -f "PLAYWRIGHT_CONFIG.md" ]; then
    echo "✅ PLAYWRIGHT_CONFIG.md exists"
fi

echo ""

# Summary
echo "=================================="
if [ $ISSUES -eq 0 ]; then
    echo "✅ Setup verification passed!"
    echo ""
    echo "Next steps:"
    echo "1. Run 'npm install' if dependencies are missing"
    echo "2. Run 'npx playwright install' to install browsers"
    echo "3. Run 'npm test' to execute tests"
else
    echo "⚠️  Found $ISSUES issue(s) to resolve"
    echo ""
    echo "Common fixes:"
    echo "- Run 'npm install' to install dependencies"
    echo "- Run 'npx playwright install' to install browsers"
    echo "- Ensure all config files exist"
fi

echo ""
