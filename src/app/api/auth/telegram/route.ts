import { NextRequest, NextResponse } from 'next/server'
import { validateTelegramWebAppData } from '@/lib/telegram'
import { prisma } from '@/lib/db'
import jwt from 'jsonwebtoken'

export async function POST(request: NextRequest) {
  try {
    const { initData } = await request.json()
    
    if (!initData) {
      return NextResponse.json(
        { error: 'Init data is required' },
        { status: 400 }
      )
    }
    
    // Validate Telegram Web App data
    const validatedData = validateTelegramWebAppData(initData)
    
    if (!validatedData) {
      return NextResponse.json(
        { error: 'Invalid Telegram Web App data' },
        { status: 401 }
      )
    }
    
    const { user } = validatedData
    
    // Save or update user in database
    const dbUser = await prisma.user.upsert({
      where: { telegramId: BigInt(user.id) },
      update: {
        username: user.username,
        firstName: user.first_name,
        lastName: user.last_name,
        languageCode: user.language_code,
        isPremium: user.is_premium || false,
      },
      create: {
        telegramId: BigInt(user.id),
        username: user.username,
        firstName: user.first_name,
        lastName: user.last_name,
        languageCode: user.language_code,
        isPremium: user.is_premium || false,
      }
    })
    
    // Create JWT token
    const token = jwt.sign(
      { 
        userId: dbUser.id,
        telegramId: user.id,
        username: user.username 
      },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    )
    
    // Create session
    await prisma.session.create({
      data: {
        userId: dbUser.id,
        token,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
      }
    })
    
    return NextResponse.json({
      success: true,
      token,
      user: {
        id: dbUser.id,
        telegramId: user.id,
        username: user.username,
        firstName: user.first_name,
        lastName: user.last_name,
        languageCode: user.language_code,
        isPremium: user.is_premium || false,
      }
    })
    
  } catch (error) {
    console.error('Authentication error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}
