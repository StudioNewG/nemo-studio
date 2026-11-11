import { Outlet, ScrollRestoration } from 'react-router'

import Footer from '@/components/ui/Footer'
import Header from '@/components/ui/Header'

export default function SiteLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </>
  )
}
