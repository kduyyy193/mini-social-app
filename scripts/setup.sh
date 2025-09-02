#!/bin/bash

# Mini Social App Setup Script
echo "🚀 Setting up Mini Social App..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate secure JWT secrets
echo "🔐 Generating secure JWT secrets..."
JWT_SECRET=$(openssl rand -base64 64)
JWT_REFRESH_SECRET=$(openssl rand -base64 64)
NEXTAUTH_SECRET=$(openssl rand -base64 64)

# Create .env.local file
echo "📝 Creating .env.local file..."
cat > .env.local << EOF
# JWT Configuration - Generated automatically
JWT_SECRET=$JWT_SECRET
JWT_REFRESH_SECRET=$JWT_REFRESH_SECRET

# API Configuration - Client-side accessible
NEXT_PUBLIC_API_BASE=https://jsonplaceholder.typicode.com

# Security
NEXTAUTH_SECRET=$NEXTAUTH_SECRET
NEXTAUTH_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000

# Development
NODE_ENV=development
EOF

echo "✅ Environment file created successfully!"

# Run tests to ensure everything is working
echo "🧪 Running tests..."
npm test -- --passWithNoTests

if [ $? -eq 0 ]; then
    echo "✅ Tests passed!"
else
    echo "⚠️  Some tests failed, but setup can continue..."
fi

# Build the application
echo "🔨 Building application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Start the development server: npm run dev"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Register a new account to get started"
echo ""
echo "🔒 Security notes:"
echo "- JWT secrets have been generated automatically"
echo "- Change these secrets in production"
echo "- Keep your .env.local file secure and never commit it"
echo ""
echo "📚 For more information, see README.md"
