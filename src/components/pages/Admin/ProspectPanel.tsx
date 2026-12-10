import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import AdminButton from '@/components/pages/Admin/AdminButton'
import AdminField, { adminInputClassName } from '@/components/pages/Admin/AdminField'
import ProspectFacts from '@/components/pages/Admin/ProspectFacts'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { prospectPanel, prospectsScreen, statusLabels, statusOrder } from '@/data/admin'
import { createProspects, prospectKeys, updateProspect } from '@/lib/api/prospects'
import {
  prospectFormSchema,
  type ProspectFormInput,
  type ProspectFormValues,
} from '@/logic/prospects/schema/schema'
import { cn } from '@/lib/utils'
import type { Prospect, TeamMember } from '@/types/apiContract'

const noOwner = 'none'
const longTextFields = ['pitch_reason', 'approach', 'to_verify', 'note'] as const
const fields = prospectPanel.fields
const placeholders = prospectPanel.placeholders

function formValuesOf(
  prospect: Prospect | undefined,
  defaultOwnerEmail: string,
): ProspectFormInput {
  return {
    business_name: prospect?.business_name ?? '',
    activity: prospect?.activity ?? '',
    city: prospect?.city ?? '',
    contact_name: prospect?.contact_name ?? '',
    phone: prospect?.phone ?? '',
    email: prospect?.email ?? '',
    profile: prospect?.profile ?? '',
    owner_email: prospect ? (prospect.owner_email ?? '') : defaultOwnerEmail,
    status: prospect?.status ?? 'to_contact',
    pitch_reason: prospect?.pitch_reason ?? '',
    approach: prospect?.approach ?? '',
    to_verify: prospect?.to_verify ?? '',
    note: prospect?.note ?? '',
  }
}

export default function ProspectPanel({
  isOpen,
  prospect,
  teamMembers,
  profiles,
  currentEmail,
  onClose,
}: {
  isOpen: boolean
  prospect: Prospect | undefined
  teamMembers: TeamMember[]
  profiles: string[]
  currentEmail: string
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
            teamMembers={teamMembers}
            profiles={profiles}
            currentEmail={currentEmail}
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
  teamMembers,
  profiles,
  currentEmail,
  onDirtyChange,
  onDone,
}: {
  prospect: Prospect | undefined
  teamMembers: TeamMember[]
  profiles: string[]
  currentEmail: string
  onDirtyChange: (isDirty: boolean) => void
  onDone: () => void
}) {
  const idPrefix = useId()
  const id = (name: string) => `${idPrefix}-${name}`
  const queryClient = useQueryClient()
  const isEditing = prospect !== undefined
  const defaultOwnerEmail = teamMembers.some((member) => member.email === currentEmail)
    ? currentEmail
    : ''
  const form = useForm<ProspectFormInput, unknown, ProspectFormValues>({
    resolver: zodResolver(prospectFormSchema),
    mode: 'onTouched',
    defaultValues: formValuesOf(prospect, defaultOwnerEmail),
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
  const ownerItems = [
    { value: noOwner, label: prospectsScreen.ownerNone },
    ...teamMembers.map((member) => ({ value: member.email, label: member.first_name })),
  ]
  const statusItems = statusOrder.map((status) => ({ value: status, label: statusLabels[status] }))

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

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pt-5 pb-6">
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

        <div className="grid grid-cols-2 gap-3">
          <AdminField id={id('activity')} label={fields.activity} isOptional>
            {(fieldProps) => (
              <input
                {...fieldProps}
                {...form.register('activity')}
                placeholder={placeholders.activity}
                className={adminInputClassName}
              />
            )}
          </AdminField>
          <AdminField id={id('city')} label={fields.city} isOptional>
            {(fieldProps) => (
              <input
                {...fieldProps}
                {...form.register('city')}
                placeholder={placeholders.city}
                className={adminInputClassName}
              />
            )}
          </AdminField>
        </div>

        <AdminField id={id('contact_name')} label={fields.contact_name} isOptional>
          {(fieldProps) => (
            <input
              {...fieldProps}
              {...form.register('contact_name')}
              placeholder={placeholders.contact_name}
              className={adminInputClassName}
            />
          )}
        </AdminField>

        <div className="grid grid-cols-2 gap-3">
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
        </div>

        <div className="grid grid-cols-2 gap-3">
          <AdminField id={id('profile')} label={fields.profile} isOptional>
            {(fieldProps) => (
              <>
                <input
                  {...fieldProps}
                  {...form.register('profile')}
                  list={id('profiles')}
                  placeholder={placeholders.profile}
                  className={adminInputClassName}
                />
                <datalist id={id('profiles')}>
                  {profiles.map((profile) => (
                    <option key={profile} value={profile} />
                  ))}
                </datalist>
              </>
            )}
          </AdminField>
          <AdminField id={id('owner_email')} label={fields.owner_email}>
            {(fieldProps) => (
              <Controller
                control={form.control}
                name="owner_email"
                render={({ field }) => (
                  <Select
                    items={ownerItems}
                    value={field.value || noOwner}
                    onValueChange={(value) => field.onChange(value === noOwner ? '' : value)}
                  >
                    <SelectTrigger id={fieldProps.id} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ownerItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            )}
          </AdminField>
        </div>

        {isEditing && (
          <AdminField id={id('status')} label={fields.status}>
            {(fieldProps) => (
              <Controller
                control={form.control}
                name="status"
                render={({ field }) => (
                  <Select items={statusItems} value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id={fieldProps.id} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            )}
          </AdminField>
        )}

        {isEditing && <ProspectFacts prospect={prospect} />}

        {longTextFields.map((name) => (
          <AdminField key={name} id={id(name)} label={fields[name]} isOptional>
            {(fieldProps) => (
              <textarea
                {...fieldProps}
                {...form.register(name)}
                rows={name === 'note' ? 4 : 3}
                placeholder={name === 'note' ? placeholders.note : undefined}
                className={cn(adminInputClassName, 'h-auto resize-none py-2')}
              />
            )}
          </AdminField>
        ))}

        {saving.isError && (
          <p role="alert" className="text-error">
            {prospectPanel.saveFailed}
          </p>
        )}
      </div>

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
