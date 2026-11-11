import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { CircleAlertIcon, CircleCheckIcon, LoaderCircleIcon } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { useForm } from 'react-hook-form'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import FormField from '@/components/ui/FormField'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { contact } from '@/data/contact'
import { contactForm } from '@/data/contactForm'
import { ContactRequestError, sendContactRequest } from '@/lib/api/contact'
import { firstNameOf } from '@/logic/contact/confirmation/confirmation'
import { formatPhone } from '@/logic/contact/phone/phone'
import {
  contactFormSchema,
  type ContactFormInput,
  type ContactFormValues,
} from '@/logic/contact/schema/schema'
import type { ContactField, ContactFieldErrorCode, ContactOffer } from '@/types/apiContract'

const emptyForm: ContactFormInput = {
  name: '',
  business: '',
  phone: '',
  email: '',
  message: '',
  website: '',
}

const cardClassName = 'relative flex flex-col gap-5 rounded-xl border bg-surface p-5 lg:p-8'

export default function ContactForm({
  offer,
  businessLabel,
}: {
  offer: ContactOffer
  businessLabel: string
}) {
  const idPrefix = useId()
  const form = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onTouched',
    defaultValues: emptyForm,
  })
  const sending = useMutation({ mutationFn: sendContactRequest })
  const confirmationTitleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (sending.isSuccess) confirmationTitleRef.current?.focus()
  }, [sending.isSuccess])

  if (sending.isSuccess) {
    const { name, phone } = sending.variables

    return (
      <div className={cardClassName}>
        <div className="flex size-14 items-center justify-center rounded-full bg-success-soft">
          <CircleCheckIcon aria-hidden="true" className="size-7 text-success" />
        </div>
        <h3
          ref={confirmationTitleRef}
          tabIndex={-1}
          className="font-heading text-h3 font-medium outline-none"
        >
          {contactForm.confirmation.title(firstNameOf(name))}
        </h3>
        <p className="text-secondary">{contactForm.confirmation.text(formatPhone(phone))}</p>
        <Button
          variant="secondary"
          className="self-start max-lg:w-full"
          onClick={() => {
            form.reset(emptyForm)
            sending.reset()
          }}
        >
          {contactForm.confirmation.reset}
        </Button>
      </div>
    )
  }

  const errorOf = (field: ContactField) => {
    const errorCode = form.formState.errors[field]?.message as ContactFieldErrorCode | undefined
    return (
      errorCode &&
      (contactForm.errors[field] as Partial<Record<ContactFieldErrorCode, string>>)[errorCode]
    )
  }
  const fieldId = (field: string) => `${idPrefix}-${field}`
  const { fields } = contactForm

  return (
    <form
      noValidate
      className={cardClassName}
      onSubmit={form.handleSubmit((values) => {
        if (!sending.isPending) sending.mutate({ ...values, offer })
      })}
    >
      {sending.isError && (
        <Alert tone="error">
          <CircleAlertIcon aria-hidden="true" />
          <AlertTitle>{contactForm.serverError.title}</AlertTitle>
          <AlertDescription>
            {sending.error instanceof ContactRequestError && sending.error.code === 'RATE_LIMITED'
              ? contactForm.serverError.rateLimitedText(contact.phone.label)
              : contactForm.serverError.text(contact.phone.label)}
          </AlertDescription>
        </Alert>
      )}
      <fieldset disabled={sending.isPending} className="contents">
        <FormField id={fieldId('name')} label={fields.name.label} error={errorOf('name')}>
          {(fieldProps) => (
            <Input
              {...fieldProps}
              {...form.register('name')}
              aria-required
              autoComplete="name"
              maxLength={120}
              placeholder={fields.name.placeholder}
            />
          )}
        </FormField>
        <FormField id={fieldId('business')} label={businessLabel} error={errorOf('business')}>
          {(fieldProps) => (
            <Input
              {...fieldProps}
              {...form.register('business')}
              autoComplete="organization"
              maxLength={120}
              placeholder={fields.business.placeholder}
            />
          )}
        </FormField>
        <div className="grid gap-5 md:grid-cols-2 md:gap-4">
          <FormField id={fieldId('phone')} label={fields.phone.label} error={errorOf('phone')}>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                {...form.register('phone')}
                aria-required
                type="tel"
                autoComplete="tel"
                placeholder={fields.phone.placeholder}
              />
            )}
          </FormField>
          <FormField id={fieldId('email')} label={fields.email.label} error={errorOf('email')}>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                {...form.register('email')}
                type="email"
                autoComplete="email"
                placeholder={fields.email.placeholder}
              />
            )}
          </FormField>
        </div>
        <FormField id={fieldId('message')} label={fields.message.label} error={errorOf('message')}>
          {(fieldProps) => (
            <Textarea
              {...fieldProps}
              {...form.register('message')}
              placeholder={fields.message.placeholder}
            />
          )}
        </FormField>
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor={fieldId('website')}>{contactForm.honeypotLabel}</label>
          <input
            id={fieldId('website')}
            tabIndex={-1}
            autoComplete="off"
            {...form.register('website')}
          />
        </div>
      </fieldset>
      <Button type="submit" aria-busy={sending.isPending} className="w-full">
        {sending.isPending ? (
          <>
            <LoaderCircleIcon aria-hidden="true" className="animate-spin" />
            {contactForm.submitting}
          </>
        ) : (
          contactForm.submit
        )}
      </Button>
      <p className="text-sm text-secondary">{contactForm.privacy}</p>
    </form>
  )
}
