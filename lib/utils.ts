import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim() + `-${Math.random().toString(36).substr(2, 9)}`
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':')
  const hour = parseInt(hours, 10)
  const period = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${period}`
}

export function getShareUrl(invitationSlug: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://invite.shubhviah.com'
  return `${baseUrl}/invite/${invitationSlug}`
}

export function getWhatsAppShareMessage(title: string, shareUrl: string): string {
  return encodeURIComponent(`🎉 You're invited!\n\n${title}\n\nView the invitation: ${shareUrl}`)
}
