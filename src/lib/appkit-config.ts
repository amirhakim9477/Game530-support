import { createAppKit } from '@reown/appkit/react'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, arbitrum, polygon, optimism, base, zora, sepolia } from 'viem/chains'

// Get projectId from https://cloud.reown.com
// For development, you can use a demo project ID, but for production get your own
// Create a .env file in the root directory and add: VITE_REOWN_PROJECT_ID=your_project_id_here
export const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || 'a01e2f3b7c1643aef7f374a0e89c2e44' // Demo project ID for development

// Create a metadata object - this will be shown in the wallet connection modal
const metadata = {
  name: 'Game Marketing',
  description: 'Game Marketing Platform',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://game-marketing.com',
  icons: []
}

// Set the networks
const networks = [mainnet, arbitrum, polygon, optimism, base, zora, sepolia]

// Create Wagmi Adapter
export const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId
})

// Create modal
export const modal = createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: {
    analytics: true,
  },
  themeMode: 'light',
  themeVariables: {
    '--w3m-accent': '#10ff00',
  }
})
