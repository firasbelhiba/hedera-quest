# Web3 Hackathon Gamification Platform

A comprehensive gamification platform for Web3 hackathons built with Next.js, TypeScript, and shadcn/ui. This platform enables participants to complete quests, earn badges, and compete on leaderboards while learning and building Web3 applications.

## 🚀 Features

### User Features
- **Authentication System**: Email/password registration and login with JWT tokens
- **Quest System**: Complete various quests ranging from profile setup to building dApps
- **Badge Collection**: Earn unique badges with different rarity levels (Common to Legendary)
- **Leaderboard**: Compete with other participants and track progress
- **Points System**: Earn points for completing quests (10 points = 1 HBAR equivalent)
- **Responsive Design**: Fully optimized for desktop and mobile devices

### Admin Features
- **Admin Dashboard**: Comprehensive overview of platform statistics
- **User Management**: View and manage user accounts
- **Quest Management**: Create, edit, and manage quests
- **Submission Review**: Manual validation system for quest submissions
- **Analytics**: Track platform performance and user engagement
- **Content Management**: Manage badges and platform content

### Quest Categories
- 🧢 **Registration Quests** (100-500 pts): Basic onboarding and profile setup
- 📜 **Certification Quests** (1,000 pts): Technical certifications and tutorials
- 🛡 **Identity Verification** (3,000 pts): D-ID verification process
- 🛠 **Builder Quests** (5,000 pts): Project submissions and development
- 🎤 **Social Media Quests** (500-1,000 pts): Community engagement
- 🎫 **Event Participation** (500-1,000 pts): Workshop and meeting attendance
- 🌟 **Community Quests** (300-500 pts): Helping other participants

## 🛠 Tech Stack

### Frontend
- **Next.js 14+** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Lucide React** for icons
- **Zustand** for state management

### Backend
- **Next.js API Routes** for serverless functions
- **PostgreSQL** database with Prisma ORM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Nodemailer** for email services

### Development Tools
- **ESLint** and **Prettier** for code quality
- **TypeScript** for type checking
- **Prisma** for database management

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd web3-hackathon-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```

   Required environment variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/web3_hackathon_platform"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   JWT_SECRET="your-jwt-secret-here"
   EMAIL_FROM="noreply@yourdomain.com"
   EMAIL_HOST="smtp.your-email-provider.com"
   EMAIL_USER="your-email-username"
   EMAIL_PASS="your-email-password"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run database migrations
   npx prisma migrate dev
   
   # (Optional) Seed the database
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

## 🗄 Database Schema

The platform uses PostgreSQL with the following main models:

- **User**: User accounts with profile information and points
- **Quest**: Available quests with details and requirements
- **QuestSubmission**: User submissions for quest completion
- **UserBadge**: Earned badges with metadata
- **PointTransaction**: Point earning/spending history
- **Admin**: Administrative user accounts

## 🔐 Authentication

The platform supports two types of authentication:

### User Authentication
- Email/password registration with email verification
- JWT-based session management
- Password reset functionality
- Profile management

### Admin Authentication
- Separate admin user system
- Role-based access control (Super Admin, Moderator, Quest Manager)
- Multi-factor authentication support
- Activity logging

## 🎮 Quest System

### Quest Types
- **Text Submission**: Users provide written responses
- **URL Submission**: Users submit links (social media, repositories, etc.)
- **File Upload**: Users upload documents or media
- **Manual Validation**: Admin review required

### Submission Workflow
1. User completes quest requirements
2. User submits evidence/completion proof
3. Admin reviews submission
4. Admin approves/rejects with comments
5. Points and badges awarded automatically upon approval

## 🏆 Badge System

### Rarity Levels
- **Common** (Gray): Basic achievements
- **Uncommon** (Blue): Standard challenges
- **Rare** (Purple): Difficult accomplishments
- **Epic** (Gold): Major milestones
- **Legendary** (Rainbow): Exceptional achievements

### Badge Features
- Visual badge collection interface
- Download badge images
- Social media sharing
- Achievement history tracking

## 📊 Admin Dashboard

### Key Features
- Real-time platform statistics
- User activity monitoring
- Quest performance analytics
- Submission review queue
- Content management tools

### Analytics
- User engagement metrics
- Quest completion rates
- Popular quest categories
- Platform health monitoring

## 🚀 Deployment

### Environment Setup
1. Set up production database (PostgreSQL)
2. Configure email service (SendGrid, etc.)
3. Set production environment variables
4. Build the application

### Build Commands
```bash
# Build for production
npm run build

# Start production server
npm start

# Run database migrations in production
npx prisma migrate deploy
```

### Deployment Platforms
- **Vercel** (Recommended for Next.js)
- **Railway** or **Heroku** for full-stack deployment
- **Docker** containers for custom deployments

## 🔧 Configuration

### Email Service
Configure your email service in the environment variables. The platform supports:
- SMTP providers (Gmail, SendGrid, etc.)
- Email templates for verification and notifications

### File Storage
Currently uses local file storage. Can be extended to support:
- AWS S3
- Cloudinary
- Other cloud storage providers

### Future Blockchain Integration
The platform is designed to support future integration with:
- Hedera Hashgraph for NFT minting
- Wallet connection for Web3 authentication
- HBAR token rewards

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Database management with [Prisma](https://prisma.io/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support and questions:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

---

**Built with ❤️ for the Web3 community**