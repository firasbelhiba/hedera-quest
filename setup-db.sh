#!/bin/bash

echo "🚀 Setting up Hedera Africa Hacks Database..."
echo ""
echo "📋 Before running this script:"
echo "1. Go to your Supabase dashboard: https://supabase.com/dashboard"
echo "2. Navigate to Settings > Database"
echo "3. Copy your database password"
echo "4. Update .env.local file with your actual password"
echo ""

read -p "Have you updated the DATABASE_URL with your actual password? (y/n): " confirm

if [[ $confirm == [yY] || $confirm == [yY][eE][sS] ]]; then
    echo ""
    echo "🔧 Generating Prisma client..."
    npx prisma generate
    
    echo ""
    echo "📊 Pushing database schema..."
    npx prisma db push
    
    echo ""
    echo "🌱 Seeding database with initial data..."
    npm run db:seed
    
    echo ""
    echo "✅ Database setup complete!"
    echo "🎉 You can now run 'npm run dev' to start the application"
    echo ""
    echo "Admin login:"
    echo "Email: admin@hederaafricahacks.com"
    echo "Password: admin123"
else
    echo ""
    echo "❌ Please update your .env.local file first:"
    echo "Replace YOUR_PASSWORD in DATABASE_URL with your actual Supabase password"
    echo ""
    echo "Then run this script again."
fi