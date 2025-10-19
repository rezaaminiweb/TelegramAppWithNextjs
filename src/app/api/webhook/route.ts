import { NextRequest, NextResponse } from 'next/server'
import { bot } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Process the update
    await bot.processUpdate(body)
    
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Telegram webhook endpoint is active',
    timestamp: new Date().toISOString()
  })
}
