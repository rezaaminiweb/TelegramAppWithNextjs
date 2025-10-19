#!/bin/bash

echo "🤖 Setting up Telegram App with Next.js"
echo "========================================"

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

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🗄️ Generating Prisma client..."
npm run db:generate

# Run database migrations
echo "🗄️ Setting up database..."
npm run db:migrate

# Seed initial data
echo "🌱 Seeding database..."
npm run db:seed

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your actual bot token and configuration"
echo "2. Create a Telegram bot with @BotFather"
echo "3. Run 'npm run dev' to start the development server"
echo "4. Test your bot and web app!"
echo ""
echo "📚 Check the README.md for detailed instructions"
