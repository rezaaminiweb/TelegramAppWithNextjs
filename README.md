# 🤖 Full-Stack Telegram App with Next.js

A comprehensive Telegram bot and web application built with Next.js, featuring user authentication, database integration, and a modern web interface.

## ✨ Features

- **Telegram Bot Integration**: Complete bot with commands and webhook support
- **Web App Interface**: Modern, responsive web application accessible from Telegram
- **User Authentication**: Secure authentication using Telegram Web App data
- **Database Management**: SQLite database with Prisma ORM
- **Real-time Updates**: Webhook-based message processing
- **User Profiles**: Comprehensive user management and profile system
- **Modern UI**: Beautiful interface with Tailwind CSS and Lucide icons

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Telegram Bot Token (from [@BotFather](https://t.me/botfather))

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd telegram-app
npm install
```

### 2. Environment Setup

Copy the environment file and configure your settings:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your actual values:

```env
# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=8393193897:AAHeasW94XupGB_swHlALdRhbBzi0305J68
TELEGRAM_WEBHOOK_URL=https://your-domain.com/api/webhook

# Database
DATABASE_URL="file:./dev.db"

# JWT Secret (generate a secure random string)
JWT_SECRET=your_secure_jwt_secret_here

# App Configuration
NEXT_PUBLIC_TELEGRAM_BOT_USERNAME=your_bot_username
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed initial data
npm run db:seed
```

### 4. Development

```bash
# Start the development server
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### 5. Bot Setup

1. Create a bot with [@BotFather](https://t.me/botfather)
2. Get your bot token
3. Set up webhook (for production) or use polling (for development)
4. Configure your bot's menu commands

## 📱 Bot Commands

- `/start` - Welcome message and user registration
- `/webapp` - Open the web application
- `/profile` - View user profile information
- `/help` - Show help message

## 🏗️ Project Structure

```
telegram-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── webhook/          # Telegram webhook endpoint
│   │   │   ├── auth/             # Authentication endpoints
│   │   │   └── user/             # User management endpoints
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx              # Main web app page
│   ├── components/
│   │   ├── AuthForm.tsx          # Authentication form
│   │   ├── LoadingSpinner.tsx    # Loading component
│   │   └── UserProfile.tsx       # User profile interface
│   ├── lib/
│   │   ├── bot-init.ts           # Bot initialization
│   │   ├── db.ts                 # Database client
│   │   └── telegram.ts           # Telegram utilities
│   └── types/
│       └── telegram.ts           # TypeScript definitions
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Database seeding
└── public/                       # Static assets
```

## 🗄️ Database Schema

The app uses SQLite with the following main entities:

- **User**: Telegram user information
- **Session**: User authentication sessions
- **Message**: Bot interaction messages
- **BotCommand**: Available bot commands

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/telegram` - Authenticate with Telegram Web App data

### User Management

- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Bot Integration

- `POST /api/webhook` - Telegram webhook endpoint
- `GET /api/webhook` - Webhook status check

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

### Webhook Setup

For production, set up your webhook:

```bash
curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://your-domain.com/api/webhook"}'
```

## 🛠️ Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema changes
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database
```

## 🔒 Security Features

- JWT-based authentication
- Telegram Web App data validation
- Secure session management
- Input validation with Zod
- CORS protection

## 🎨 UI/UX Features

- Responsive design
- Dark/light theme support
- Telegram-native styling
- Loading states and error handling
- Interactive components

## 📚 Technologies Used

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (easily switchable to PostgreSQL/MySQL)
- **Authentication**: JWT, Telegram Web App
- **Bot**: node-telegram-bot-api
- **Icons**: Lucide React
- **Validation**: Zod

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Join our community discussions

## 🔮 Future Enhancements

- [ ] Real-time messaging
- [ ] File upload support
- [ ] Advanced user analytics
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Payment integration
- [ ] Push notifications

---

Made with ❤️ using Next.js and Telegram Bot API
