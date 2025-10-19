import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create initial bot commands
  const commands = [
    {
      command: 'start',
      description: 'Start the bot and get welcome message'
    },
    {
      command: 'webapp',
      description: 'Open the web application'
    },
    {
      command: 'profile',
      description: 'View your profile information'
    },
    {
      command: 'help',
      description: 'Show help message with all commands'
    }
  ]

  for (const cmd of commands) {
    await prisma.botCommand.upsert({
      where: { command: cmd.command },
      update: { description: cmd.description },
      create: {
        command: cmd.command,
        description: cmd.description,
        isActive: true
      }
    })
  }

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
