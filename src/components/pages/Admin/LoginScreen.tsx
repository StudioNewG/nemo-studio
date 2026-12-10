import { useMutation } from '@tanstack/react-query'
import { LoaderCircleIcon } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'

import AdminButton from '@/components/pages/Admin/AdminButton'
import AdminField, { adminInputClassName } from '@/components/pages/Admin/AdminField'
import { login } from '@/data/admin'
import { site } from '@/data/site'
import { isWrongPassword, signInWithPassword } from '@/lib/api/auth'

export default function LoginScreen() {
  const emailId = useId()
  const passwordId = useId()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const signingIn = useMutation({ mutationFn: signInWithPassword })

  function submit(event: FormEvent) {
    event.preventDefault()
    signingIn.mutate({ email: email.trim().toLowerCase(), password })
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
        <form className="flex flex-col gap-6" onSubmit={submit}>
          <div className="flex flex-col gap-1">
            <h1 className="text-base leading-6 font-medium">{login.title}</h1>
            <p className="text-horse-grey">{login.description}</p>
          </div>
          <div className="flex flex-col gap-4">
            <AdminField id={emailId} label={login.emailLabel}>
              {(fieldProps) => (
                <input
                  {...fieldProps}
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={adminInputClassName}
                />
              )}
            </AdminField>
            <AdminField id={passwordId} label={login.passwordLabel}>
              {(fieldProps) => (
                <input
                  {...fieldProps}
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={adminInputClassName}
                />
              )}
            </AdminField>
          </div>
          {signingIn.isError && (
            <p role="alert" className="text-error">
              {isWrongPassword(signingIn.error) ? login.wrongPassword : login.signInFailed}
            </p>
          )}
          <AdminButton variant="primary" type="submit" disabled={signingIn.isPending}>
            {signingIn.isPending && (
              <LoaderCircleIcon aria-hidden="true" className="animate-spin" strokeWidth={1.5} />
            )}
            {signingIn.isPending ? login.signingIn : login.submit}
          </AdminButton>
        </form>
      </div>
    </main>
  )
}
