import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'

import Footer from '@/components/ui/Footer'
import Header from '@/components/ui/Header'
import { queryClient } from '@/lib/queryClient'

export default function SiteLayout() {
  const isHome = useLocation().pathname === '/'

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        {!isHome && <Header />}
        <Outlet />
        {!isHome && <Footer />}
        <ScrollRestoration />
      </MotionConfig>
    </QueryClientProvider>
  )
}
