import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import AdminButton from '@/components/pages/Admin/AdminButton'
import AdminField, { adminInputClassName } from '@/components/pages/Admin/AdminField'
import StatusSelect from '@/components/pages/Admin/StatusSelect'
import { SlimScrollbar } from '@/components/ui/slim-scrollbar'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { prospectPanel } from '@/data/admin'
import { createProspects, prospectKeys, updateProspect } from '@/lib/api/prospects'
import {
  prospectFormSchema,
  type ProspectFormInput,
  type ProspectFormValues,
} from '@/logic/prospects/schema/schema'
import type { Prospect } from '@/types/apiContract'

const fields = prospectPanel.fields
const placeholders = prospectPanel.placeholders

function formValuesOf(prospect: Prospect | undefined): ProspectFormInput {
  return {
    business_name: prospect?.business_name ?? '',
    phone: prospect?.phone ?? '',
    email: prospect?.email ?? '',
    status: prospect?.status ?? 'to_contact',
    score: prospect?.score?.toString() ?? '',
  }
}

export default function ProspectPanel({
  isOpen,
  prospect,
  onClose,
}: {
  isOpen: boolean
  prospect: Prospect | undefined
  onClose: () => void
}) {
  const [isDirty, setIsDirty] = useState(false)

  return (
    // Un clic à côté ne ferme pas un formulaire commencé, pour ne pas perdre la saisie.
    <Sheet
      open={isOpen}
      disablePointerDismissal={isDirty}
      onOpenChange={(open) => !open && onClose()}
      onOpenChangeComplete={(open) => !open && setIsDirty(false)}
    >
      <SheetContent closeLabel={prospectPanel.close}>
        {isOpen && (
          <ProspectForm
            key={prospect?.id ?? 'new'}
            prospect={prospect}
            onDirtyChange={setIsDirty}
            onDone={onClose}
          />
        )}
      </SheetContent>
    </Sheet>
  )
}

function ProspectForm({
  prospect,
  onDirtyChange,
  onDone,
}: {
  prospect: Prospect | undefined
  onDirtyChange: (isDirty: boolean) => void
  onDone: () => void
}) {
  const idPrefix = useId()
  const id = (name: string) => `${idPrefix}-${name}`
  const queryClient = useQueryClient()
  const isEditing = prospect !== undefined
  const form = useForm<ProspectFormInput, unknown, ProspectFormValues>({
    resolver: zodResolver(prospectFormSchema),
    mode: 'onTouched',
    defaultValues: formValuesOf(prospect),
  })
  const saving = useMutation({
    mutationFn: (values: ProspectFormValues) =>
      prospect ? updateProspect(prospect.id, values) : createProspects([values]),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: prospectKeys.all })
      onDone()
    },
  })
  const { errors, isDirty } = form.formState

  useEffect(() => onDirtyChange(isDirty), [isDirty, onDirtyChange])

  return (
    <form
      noValidate
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={form.handleSubmit((values) => saving.mutate(values))}
    >
      <SheetHeader>
        <SheetTitle>{isEditing ? prospectPanel.editTitle : prospectPanel.addTitle}</SheetTitle>
        <SheetDescription>{prospectPanel.description}</SheetDescription>
      </SheetHeader>

      <SlimScrollbar
        label={prospectPanel.scrollLabel}
        className="min-h-0 flex-1"
        viewportClassName="flex flex-col gap-4 px-6 pt-5 pb-6"
      >
        <AdminField
          id={id('business_name')}
          label={fields.business_name}
          error={errors.business_name && prospectPanel.businessNameRequired}
        >
          {(fieldProps) => (
            <input
              {...fieldProps}
              {...form.register('business_name')}
              autoFocus
              className={adminInputClassName}
            />
          )}
        </AdminField>

        <AdminField id={id('phone')} label={fields.phone} isOptional>
          {(fieldProps) => (
            <input
              {...fieldProps}
              {...form.register('phone')}
              type="tel"
              placeholder={placeholders.phone}
              className={adminInputClassName}
            />
          )}
        </AdminField>

        <AdminField
          id={id('email')}
          label={fields.email}
          isOptional
          error={errors.email && prospectPanel.emailInvalid}
        >
          {(fieldProps) => (
            <input
              {...fieldProps}
              {...form.register('email')}
              type="email"
              placeholder={placeholders.email}
              className={adminInputClassName}
            />
          )}
        </AdminField>

        <AdminField id={id('status')} label={fields.status}>
          {(fieldProps) => (
            <Controller
              control={form.control}
              name="status"
              render={({ field }) => (
                <StatusSelect id={fieldProps.id} value={field.value} onChange={field.onChange} />
              )}
            />
          )}
        </AdminField>

        <AdminField
          id={id('score')}
          label={fields.score}
          isOptional
          error={errors.score && prospectPanel.scoreInvalid}
        >
          {(fieldProps) => (
            <input
              {...fieldProps}
              {...form.register('score')}
              type="number"
              inputMode="numeric"
              min={0}
              max={100}
              step={1}
              placeholder={placeholders.score}
              className={adminInputClassName}
            />
          )}
        </AdminField>

        {prospect && <ProspectInsights prospect={prospect} />}

        {saving.isError && (
          <p role="alert" className="text-error">
            {prospectPanel.saveFailed}
          </p>
        )}
      </SlimScrollbar>

      <SheetFooter>
        <AdminButton variant="ghost" type="button" onClick={onDone}>
          {prospectPanel.cancel}
        </AdminButton>
        <AdminButton variant="primary" type="submit" aria-busy={saving.isPending}>
          {saving.isPending
            ? prospectPanel.saving
            : isEditing
              ? prospectPanel.submitEdit
              : prospectPanel.submitAdd}
        </AdminButton>
      </SheetFooter>
    </form>
  )
}

const insightKeys = ['web_need', 'pitch_reason', 'approach'] as const

function ProspectInsights({ prospect }: { prospect: Prospect }) {
  const insights = insightKeys.filter((key) => prospect[key])
  if (insights.length === 0) return null

  return (
    <dl className="mt-2 flex flex-col gap-4 rounded-md bg-muted p-4">
      {insights.map((key) => (
        <div key={key} className="flex flex-col gap-1">
          <dt className="text-horse-grey">{prospectPanel.insights[key]}</dt>
          <dd className="text-primary">{prospect[key]}</dd>
        </div>
      ))}
    </dl>
  )
}
