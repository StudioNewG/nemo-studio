import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { Outlet, ScrollRestoration } from 'react-router'

import Footer from '@/components/ui/Footer'
import Header from '@/components/ui/Header'
import { queryClient } from '@/lib/queryClient'

export default function SiteLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <Header />
        <Outlet />
        <Footer />
        <ScrollRestoration />
      </MotionConfig>
    </QueryClientProvider>
  )
}
