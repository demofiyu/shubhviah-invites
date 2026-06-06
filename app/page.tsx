'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Shubhviah Invites
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          Create beautiful, customizable digital event invitations and share them instantly with your guests.
        </p>
        
        <div className="space-y-4 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Features</h2>
            <ul className="space-y-3 text-left text-gray-700">
              <li className="flex items-center">
                <span className="text-green-500 font-bold mr-3">✓</span>
                Beautiful customizable themes
              </li>
              <li className="flex items-center">
                <span className="text-green-500 font-bold mr-3">✓</span>
                QR code generation for easy sharing
              </li>
              <li className="flex items-center">
                <span className="text-green-500 font-bold mr-3">✓</span>
                Download invitations as PDF
              </li>
              <li className="flex items-center">
                <span className="text-green-500 font-bold mr-3">✓</span>
                Guest RSVP management
              </li>
              <li className="flex items-center">
                <span className="text-green-500 font-bold mr-3">✓</span>
                Share via WhatsApp, email, or link
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center">
          <Link href="/auth/signup" className="inline-block">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 w-full">
              Get Started
            </button>
          </Link>
          <Link href="/auth/login" className="inline-block">
            <button className="px-8 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg font-semibold hover:bg-blue-50 w-full">
              Sign In
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
