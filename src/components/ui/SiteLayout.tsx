import { QueryClientProvider } from '@tanstack/react-query'
import { Outlet, ScrollRestoration } from 'react-router'

import Footer from '@/components/ui/Footer'
import Header from '@/components/ui/Header'
import { queryClient } from '@/lib/queryClient'

export default function SiteLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </QueryClientProvider>
  )
}
