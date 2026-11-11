import type { ReactNode } from 'react'

import { Label } from '@/components/ui/label'

type FieldProps = { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }

export default function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: (fieldProps: FieldProps) => ReactNode
}) {
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children({ id, 'aria-invalid': !!error, 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  )
}
