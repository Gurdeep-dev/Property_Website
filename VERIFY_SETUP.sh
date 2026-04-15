#!/bin/bash
# Verification Script for Mobile & Authentication Setup

echo "🔍 Verifying Land Sale Website Setup..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi
echo "✅ Node.js: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi
echo "✅ npm: $(npm -v)"

echo ""
echo "📦 Checking dependencies..."

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found"
    exit 1
fi
echo "✅ package.json found"

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found (create one with default values)"
fi

echo ""
echo "📂 Checking file structure..."

# Check required files
required_files=(
    "server.js"
    "middleware/auth.js"
    "routes/auth.js"
    "views/admin-login.html"
    "public/js/admin.js"
    "public/css/style.css"
)

for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file - MISSING!"
    fi
done

echo ""
echo "📚 Checking documentation..."

doc_files=(
    "QUICK_START.md"
    "MOBILE_AND_AUTH_GUIDE.md"
    "IMPLEMENTATION_SUMMARY.md"
)

for doc in "${doc_files[@]}"; do
    if [ -f "$doc" ]; then
        echo "✅ $doc"
    else
        echo "⚠️  $doc - MISSING (documentation)"
    fi
done

echo ""
echo "🚀 Installation Steps:"
echo "1. npm install"
echo "2. npm start"
echo "3. Visit http://localhost:3000"
echo "4. Access admin at http://localhost:3000/admin-login"
echo ""
echo "🔑 Default Credentials:"
echo "   PIN: 123456"
echo "   Password: admin@2026"
echo ""
echo "✨ Verification complete!"
