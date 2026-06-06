import { z } from 'zod'

export const SignUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const SignInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Invalid password'),
})

export const InvitationSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  date: z.string().datetime(),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format (HH:MM)'),
  venue: z.string().min(3, 'Venue must be at least 3 characters'),
  hostName: z.string().min(2, 'Host name must be at least 2 characters'),
  theme: z.enum(['minimal', 'floral', 'corporate', 'party']),
  colors: z.object({
    primary: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format'),
    secondary: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format'),
  }),
  imageUrl: z.string().url().optional(),
})

export const RSVPSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  status: z.enum(['YES', 'NO', 'MAYBE']),
  message: z.string().optional(),
})

export type SignUpInput = z.infer<typeof SignUpSchema>
export type SignInInput = z.infer<typeof SignInSchema>
export type InvitationInput = z.infer<typeof InvitationSchema>
export type RSVPInput = z.infer<typeof RSVPSchema>
