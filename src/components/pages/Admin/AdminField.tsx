import type { ReactNode } from 'react'

import { prospectPanel } from '@/data/admin'

type FieldProps = { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }

export const adminInputClassName =
  'h-9 w-full min-w-0 rounded-md bg-surface px-3 text-[13px] text-primary shadow-[inset_0_0_0_1px_rgb(15_23_42/0.12)] outline-none placeholder:text-placeholder hover:shadow-[inset_0_0_0_1px_rgb(15_23_42/0.2)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-horse-blue),0_0_0_3px_rgb(38_31_236/0.14)] aria-invalid:shadow-[inset_0_0_0_1px_var(--color-error,#c81e1e)]'

export default function AdminField({
  id,
  label,
  isOptional = false,
  error,
  children,
}: {
  id: string
  label: string
  isOptional?: boolean
  error?: string
  children: (fieldProps: FieldProps) => ReactNode
}) {
  const errorId = `${id}-error`

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="font-medium">
        {label}
        {isOptional && (
          <span className="font-normal text-horse-grey"> {prospectPanel.optional}</span>
        )}
      </label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="text-error">
          {error}
        </p>
      )}
    </div>
  )
}
