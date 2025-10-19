import TelegramBot from 'node-telegram-bot-api'
import crypto from 'crypto'
import { prisma } from './db'

// Initialize Telegram Bot
export const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN!, { polling: false })

// Telegram Web App utilities
export interface TelegramWebAppUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
  is_premium?: boolean
}

export interface TelegramWebAppInitData {
  query_id: string
  user: TelegramWebAppUser
  auth_date: number
  hash: string
}

// Validate Telegram Web App init data
export function validateTelegramWebAppData(initData: string): TelegramWebAppInitData | null {
  try {
    const urlParams = new URLSearchParams(initData)
    const hash = urlParams.get('hash')
    
    if (!hash) return null
    
    // Remove hash from params for validation
    urlParams.delete('hash')
    
    // Sort parameters alphabetically
    const sortedParams = Array.from(urlParams.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('\n')
    
    // Create secret key from bot token
    const secretKey = crypto
      .createHmac('sha256', process.env.TELEGRAM_BOT_TOKEN!)
      .update('WebAppData')
      .digest()
    
    // Calculate hash
    const calculatedHash = crypto
      .createHmac('sha256', secretKey)
      .update(sortedParams)
      .digest('hex')
    
    if (calculatedHash !== hash) return null
    
    // Parse user data
    const userStr = urlParams.get('user')
    if (!userStr) return null
    
    const user = JSON.parse(userStr)
    
    return {
      query_id: urlParams.get('query_id') || '',
      user,
      auth_date: parseInt(urlParams.get('auth_date') || '0'),
      hash
    }
  } catch (error) {
    console.error('Error validating Telegram Web App data:', error)
    return null
  }
}

// Bot command handlers
export const botCommands = {
  start: async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id
    const user = msg.from
    
    if (!user) return
    
    // Save or update user in database
    await prisma.user.upsert({
      where: { telegramId: BigInt(user.id) },
      update: {
        username: user.username,
        firstName: user.first_name,
        lastName: user.last_name,
        languageCode: user.language_code,
        isPremium: (user as { is_premium?: boolean }).is_premium || false,
      },
      create: {
        telegramId: BigInt(user.id),
        username: user.username,
        firstName: user.first_name,
        lastName: user.last_name,
        languageCode: user.language_code,
        isPremium: (user as { is_premium?: boolean }).is_premium || false,
      }
    })
    
    const welcomeMessage = `
🎉 Welcome to our Telegram App!

Hello ${user.first_name}! 👋

This bot provides access to our web application. You can:

🔹 Use /webapp to open the web interface
🔹 Use /profile to view your profile
🔹 Use /help to see all available commands

Start by opening the web app to explore all features!
    `
    
    await bot.sendMessage(chatId, welcomeMessage, {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '🌐 Open Web App',
              web_app: { url: process.env.NEXT_PUBLIC_APP_URL! }
            }
          ]
        ]
      }
    })
  },
  
  webapp: async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id
    
    await bot.sendMessage(chatId, '🌐 Opening Web App...', {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '🚀 Launch App',
              web_app: { url: process.env.NEXT_PUBLIC_APP_URL! }
            }
          ]
        ]
      }
    })
  },
  
  profile: async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id
    const user = msg.from
    
    if (!user) return
    
    const dbUser = await prisma.user.findUnique({
      where: { telegramId: BigInt(user.id) }
    })
    
    if (!dbUser) {
      await bot.sendMessage(chatId, '❌ User not found. Please use /start first.')
      return
    }
    
    const profileMessage = `
👤 Your Profile

🆔 ID: ${dbUser.telegramId}
👤 Name: ${dbUser.firstName} ${dbUser.lastName || ''}
📛 Username: @${dbUser.username || 'Not set'}
🌍 Language: ${dbUser.languageCode || 'Not set'}
⭐ Premium: ${dbUser.isPremium ? 'Yes' : 'No'}
📅 Joined: ${dbUser.createdAt.toLocaleDateString()}
    `
    
    await bot.sendMessage(chatId, profileMessage)
  },
  
  help: async (msg: TelegramBot.Message) => {
    const chatId = msg.chat.id
    
    const helpMessage = `
🤖 Available Commands:

/start - Start the bot and register
/webapp - Open the web application
/profile - View your profile information
/help - Show this help message

🌐 Web App Features:
• Interactive interface
• Real-time updates
• Advanced functionality
• Mobile-friendly design

Need more help? Contact our support team!
    `
    
    await bot.sendMessage(chatId, helpMessage)
  }
}

// Initialize bot commands
export function initializeBot() {
  // Set bot commands
  bot.setMyCommands([
    { command: 'start', description: 'Start the bot' },
    { command: 'webapp', description: 'Open web application' },
    { command: 'profile', description: 'View your profile' },
    { command: 'help', description: 'Show help message' }
  ])
  
  // Command handlers
  bot.onText(/\/start/, botCommands.start)
  bot.onText(/\/webapp/, botCommands.webapp)
  bot.onText(/\/profile/, botCommands.profile)
  bot.onText(/\/help/, botCommands.help)
  
  // Handle web app data
  bot.on('message', async (msg) => {
    if (msg.web_app_data) {
      const chatId = msg.chat.id
      await bot.sendMessage(chatId, '✅ Web app data received! Processing...')
    }
  })
  
  console.log('🤖 Telegram bot initialized successfully!')
}
