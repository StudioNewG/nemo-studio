import { QueryClientProvider } from '@tanstack/react-query'
import { LoaderCircleIcon } from 'lucide-react'

import LoginScreen from '@/components/pages/Admin/LoginScreen'
import ProspectsScreen from '@/components/pages/Admin/ProspectsScreen'
import { useSession } from '@/components/pages/Admin/useSession'
import Seo from '@/components/ui/Seo'
import { SlimScrollbar } from '@/components/ui/slim-scrollbar'
import { adminPage, login } from '@/data/admin'
import { pages } from '@/data/pages'
import { queryClient } from '@/lib/queryClient'
import { isIndexable } from '@/logic/seo/indexability/indexability'

export default function AdminPage() {
  const sessionState = useSession()

  return (
    <QueryClientProvider client={queryClient}>
      <Seo
        title={pages.admin.title}
        description={pages.admin.description}
        isIndexable={isIndexable(pages.admin)}
      />
      <SlimScrollbar
        label={adminPage.scrollLabel}
        className="h-dvh bg-[#fcfbfe]"
      >
        <div className="min-h-dvh bg-[#fcfbfe] [--background-color-surface:#ffffff] text-[13px] leading-5 tracking-[-0.005em] text-primary tabular-nums">
          {sessionState.status === 'loading' ? (
            <div className="flex min-h-dvh items-center justify-center gap-2 text-horse-grey">
              <h1 className="sr-only">{login.title}</h1>
              <LoaderCircleIcon className="size-4 animate-spin" strokeWidth={1.5} />
              {adminPage.loading}
            </div>
          ) : sessionState.session ? (
            <ProspectsScreen email={sessionState.session.user.email ?? ''} />
          ) : (
            <LoginScreen />
          )}
        </div>
      </SlimScrollbar>
    </QueryClientProvider>
  )
}
