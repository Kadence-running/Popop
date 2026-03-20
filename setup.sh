#!/bin/bash

# Setup script for SportTrainer Development Environment
# This script helps new developers get the project running locally

echo "🚀 SportTrainer Development Setup"
echo "=================================="
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📋 Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo "✅ .env.local created"
    echo ""
    echo "⚠️  IMPORTANT: Update .env.local with your Strava credentials:"
    echo "   - Get your Client ID and Secret from https://www.strava.com/settings/api"
    echo "   - Update STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET"
    echo "   - Generate a JWT_SECRET: openssl rand -base64 32"
    echo ""
else
    echo "✅ .env.local already exists"
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🗄️  Setting up database..."
npx prisma migrate dev --name init

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Update .env.local with your Strava credentials"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
