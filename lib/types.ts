// Type definitions for the application

export interface InvitationColors {
  primary: string
  secondary: string
}

export interface InvitationData {
  id: string
  slug: string
  title: string
  description?: string
  date: Date
  time: string
  venue: string
  hostName: string
  theme: 'minimal' | 'floral' | 'corporate' | 'party'
  colors: InvitationColors
  imageUrl?: string
  qrCodeData?: string
  published: boolean
  createdAt: Date
  updatedAt: Date
}

export interface RSVPData {
  id: string
  invitationId: string
  name: string
  email: string
  status: 'YES' | 'NO' | 'MAYBE' | 'PENDING'
  message?: string
  createdAt: Date
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

export type ThemeType = 'minimal' | 'floral' | 'corporate' | 'party'

export const THEME_PRESETS: Record<ThemeType, InvitationColors> = {
  minimal: {
    primary: '#000000',
    secondary: '#ffffff',
  },
  floral: {
    primary: '#d4446f',
    secondary: '#ffd4e5',
  },
  corporate: {
    primary: '#1e3a8a',
    secondary: '#dbeafe',
  },
  party: {
    primary: '#f97316',
    secondary: '#fef3c7',
  },
}
