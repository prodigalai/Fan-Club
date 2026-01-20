'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { ChatWidget } from '@/components/chat-widget'

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLanding = pathname === '/'

  return (
    <>
      {children}
      {!isLanding ? <ChatWidget /> : null}
    </>
  )
}

