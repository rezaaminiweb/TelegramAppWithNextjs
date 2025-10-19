import { initializeBot } from './telegram'

// Initialize the bot when this module is imported
if (typeof window === 'undefined') {
  // Only run on server side
  initializeBot()
}
