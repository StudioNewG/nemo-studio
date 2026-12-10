import { useMutation } from '@tanstack/react-query'
import { MailCheckIcon } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { z } from 'zod'

import AdminButton from '@/components/pages/Admin/AdminButton'
import AdminField, { adminInputClassName } from '@/components/pages/Admin/AdminField'
import { login } from '@/data/admin'
import { site } from '@/data/site'
import { sendSignInLink } from '@/lib/api/auth'

export default function LoginScreen() {
  const emailId = useId()
  const [email, setEmail] = useState('')
  const [isEmailInvalid, setIsEmailInvalid] = useState(false)
  const sending = useMutation({ mutationFn: sendSignInLink })

  function submit(event: FormEvent) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()
    if (!z.email().safeParse(normalizedEmail).success) {
      setIsEmailInvalid(true)
      return
    }
    setIsEmailInvalid(false)
    sending.mutate(normalizedEmail)
  }

  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="flex w-full max-w-[360px] flex-col gap-6 rounded-md bg-surface p-8 shadow-raised">
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-md bg-accent font-medium text-on-accent"
        >
          {site.logoMark}
        </span>
        {sending.isSuccess ? (
          <div className="flex flex-col gap-4" role="status">
            <MailCheckIcon className="size-5 text-accent" strokeWidth={1.5} />
            <div className="flex flex-col gap-1">
              <h1 className="text-base leading-6 font-medium">{login.sentTitle}</h1>
              <p className="text-horse-grey">{login.sentDescription(sending.variables)}</p>
            </div>
            <AdminButton
              variant="ghost"
              className="self-start px-0"
              onClick={() => sending.reset()}
            >
              {login.useAnotherEmail}
            </AdminButton>
          </div>
        ) : (
          <form className="flex flex-col gap-6" noValidate onSubmit={submit}>
            <div className="flex flex-col gap-1">
              <h1 className="text-base leading-6 font-medium">{login.title}</h1>
              <p className="text-horse-grey">{login.description}</p>
            </div>
            <AdminField
              id={emailId}
              label={login.emailLabel}
              error={isEmailInvalid ? login.invalidEmail : undefined}
            >
              {(fieldProps) => (
                <input
                  {...fieldProps}
                  type="email"
                  autoComplete="email"
                  placeholder={login.emailPlaceholder}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={adminInputClassName}
                />
              )}
            </AdminField>
            {sending.isError && (
              <p role="alert" className="text-error">
                {login.sendFailed}
              </p>
            )}
            <AdminButton variant="primary" type="submit" aria-busy={sending.isPending}>
              {sending.isPending ? login.sending : login.submit}
            </AdminButton>
          </form>
        )}
      </div>
    </main>
  )
}
