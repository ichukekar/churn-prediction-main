"use client"

import { AuthProvider } from "@/lib/auth-context"
import { NotificationsProvider } from "@/lib/notifications-context"
import { AppWrapper } from "@/components/app-wrapper"

export default function Home() {
  return (
    <AuthProvider>
      <NotificationsProvider>
        <AppWrapper />
      </NotificationsProvider>
    </AuthProvider>
  )
}
