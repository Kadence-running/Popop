# Setup script for SportTrainer Development Environment
# This script helps new developers get the project running locally
# Run: .\setup.ps1

Write-Host "🚀 SportTrainer Development Setup" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env.local exists
if (!(Test-Path .env.local)) {
    Write-Host "📋 Creating .env.local from .env.example..." -ForegroundColor Yellow
    Copy-Item .env.example .env.local
    Write-Host "✅ .env.local created" -ForegroundColor Green
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Update .env.local with your Strava credentials:" -ForegroundColor Yellow
    Write-Host "   - Get your Client ID and Secret from https://www.strava.com/settings/api"
    Write-Host "   - Update STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET"
    Write-Host "   - Generate a JWT_SECRET (use a random strong string)"
    Write-Host ""
} else {
    Write-Host "✅ .env.local already exists" -ForegroundColor Green
}

Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
npm install

Write-Host ""
Write-Host "🗄️  Setting up database..." -ForegroundColor Cyan
npx prisma migrate dev --name init

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🎯 Next steps:" -ForegroundColor Cyan
Write-Host "1. Update .env.local with your Strava credentials"
Write-Host "2. Run: npm run dev"
Write-Host "3. Open: http://localhost:3000"
Write-Host ""
