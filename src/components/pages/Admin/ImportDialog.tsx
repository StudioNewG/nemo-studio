import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ArrowRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  FileSpreadsheetIcon,
  UploadIcon,
} from 'lucide-react'
import { useId, useRef, useState, type ChangeEvent } from 'react'

import AdminButton from '@/components/pages/Admin/AdminButton'
import AdminField, { adminInputClassName } from '@/components/pages/Admin/AdminField'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { importDialog, importFieldLabels } from '@/data/admin'
import { createProspects, prospectKeys } from '@/lib/api/prospects'
import { parseCsv } from '@/logic/prospects/csv/csv'
import {
  buildImport,
  guessMapping,
  importFields,
  type ImportField,
} from '@/logic/prospects/importRows/importRows'
import type { Prospect } from '@/types/apiContract'

type ParsedFile = { name: string; headers: string[]; rows: string[][] }

const ignored = 'ignore'
const mappingItems = [
  { value: ignored, label: importDialog.ignore },
  ...importFields.map((field) => ({ value: field, label: importFieldLabels[field] })),
]

export default function ImportDialog({
  isOpen,
  existingProspects,
  onClose,
}: {
  isOpen: boolean
  existingProspects: Prospect[]
  onClose: () => void
}) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent closeLabel={importDialog.close}>
        {isOpen && <ImportFlow existingProspects={existingProspects} onDone={onClose} />}
      </DialogContent>
    </Dialog>
  )
}

function ImportFlow({
  existingProspects,
  onDone,
}: {
  existingProspects: Prospect[]
  onDone: () => void
}) {
  const fileInputId = useId()
  const profileId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const queryClient = useQueryClient()
  const [file, setFile] = useState<ParsedFile>()
  const [isUnreadable, setIsUnreadable] = useState(false)
  const [mapping, setMapping] = useState<(ImportField | null)[]>([])
  const [profile, setProfile] = useState('')
  const importing = useMutation({
    mutationFn: createProspects,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: prospectKeys.all }),
  })

  async function readFile(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0]
    event.target.value = ''
    if (!picked) return
    const [headers, ...rows] = parseCsv(await picked.text())
    if (!headers || rows.length === 0) {
      setIsUnreadable(true)
      return
    }
    setIsUnreadable(false)
    setFile({ name: picked.name, headers, rows })
    setMapping(guessMapping(headers))
    importing.reset()
  }

  const fileInput = (
    <input
      ref={fileInputRef}
      id={fileInputId}
      type="file"
      accept=".csv,text/csv"
      className="sr-only"
      onChange={(event) => void readFile(event)}
    />
  )

  if (importing.isSuccess) {
    return (
      <>
        <div className="flex flex-col items-start gap-4 px-6 pt-6 pb-8" role="status">
          <CircleCheckIcon className="size-5 text-[#0e7a3e]" strokeWidth={1.5} />
          <div className="flex flex-col gap-1">
            <DialogTitle>{importDialog.doneTitle(importing.variables.length)}</DialogTitle>
            <DialogDescription>{importDialog.doneDescription}</DialogDescription>
          </div>
        </div>
        <DialogFooter>
          <AdminButton variant="primary" onClick={onDone}>
            {importDialog.close}
          </AdminButton>
        </DialogFooter>
      </>
    )
  }

  if (!file) {
    return (
      <>
        <DialogHeader>
          <DialogTitle>{importDialog.title}</DialogTitle>
          <DialogDescription>{importDialog.pickDescription}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 px-6 pt-5 pb-6">
          {fileInput}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg bg-[#fcfbfe] text-horse-grey shadow-[inset_0_0_0_1px_rgb(15_23_42/0.12)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgb(15_23_42/0.2)] focus-visible:outline-2 focus-visible:outline-accent"
          >
            <UploadIcon className="size-5" strokeWidth={1.5} />
            <span className="font-medium text-primary">{importDialog.pickButton}</span>
          </button>
          {isUnreadable && (
            <p role="alert" className="text-error">
              {importDialog.unreadable}
            </p>
          )}
        </div>
      </>
    )
  }

  const hasNameColumn = mapping.includes('business_name')
  const preview = hasNameColumn
    ? buildImport(file.rows, mapping, profile, existingProspects)
    : { prospects: [], duplicateCount: 0 }
  const toImport = preview.prospects.length

  return (
    <>
      <DialogHeader>
        <DialogTitle>{importDialog.title}</DialogTitle>
        <DialogDescription>{importDialog.reviewDescription}</DialogDescription>
      </DialogHeader>

      <div className="flex min-h-0 flex-col gap-5 overflow-y-auto px-6 pt-5 pb-6">
        <div className="flex items-center gap-3 rounded-lg bg-[#fcfbfe] p-3 shadow-ring">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
            <FileSpreadsheetIcon className="size-4" strokeWidth={1.5} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium" title={file.name}>
              {file.name}
            </p>
            <p className="text-horse-grey">{importDialog.rowCount(file.rows.length)}</p>
          </div>
          {fileInput}
          <AdminButton
            variant="ghost"
            className="text-accent hover:text-accent-strong"
            onClick={() => fileInputRef.current?.click()}
          >
            {importDialog.changeFile}
          </AdminButton>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg px-4 py-3 shadow-ring">
            <p className="text-xl leading-7 font-medium">{toImport}</p>
            <p className="text-horse-grey">{importDialog.newProspects(toImport)}</p>
          </div>
          <div className="rounded-lg px-4 py-3 shadow-ring">
            <p className="text-xl leading-7 font-medium">{preview.duplicateCount}</p>
            <p className="text-horse-grey">{importDialog.duplicates}</p>
          </div>
        </div>

        {!mapping.includes('profile') && (
          <AdminField id={profileId} label={importDialog.profileLabel} isOptional>
            {(fieldProps) => (
              <input
                {...fieldProps}
                value={profile}
                onChange={(event) => setProfile(event.target.value)}
                placeholder={importDialog.profilePlaceholder}
                className={adminInputClassName}
              />
            )}
          </AdminField>
        )}

        <div className="flex flex-col gap-2">
          <p className="font-medium">{importDialog.columnsTitle}</p>
          <div className="overflow-hidden rounded-lg shadow-ring">
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[32%]" />
                <col />
                <col className="w-10" />
                <col className="w-[34%]" />
              </colgroup>
              <thead>
                <tr className="text-horse-grey">
                  <th className="h-10 px-3 font-normal">{importDialog.columns.file}</th>
                  <th className="h-10 px-3 font-normal">{importDialog.columns.example}</th>
                  <th />
                  <th className="h-10 px-3 font-normal">{importDialog.columns.dashboard}</th>
                </tr>
              </thead>
              <tbody>
                {file.headers.map((header, column) => {
                  const example = file.rows.find((row) => row[column]?.trim())?.[column] ?? ''
                  return (
                    <tr
                      key={`${header}-${column}`}
                      className="shadow-[0_-1px_0_rgb(15_23_42/0.08)]"
                    >
                      <td className="h-11 truncate px-3 font-medium" title={header}>
                        {header}
                      </td>
                      <td className="h-11 truncate px-3 text-horse-grey" title={example}>
                        {example}
                      </td>
                      <td className="text-horse-grey">
                        <ArrowRightIcon className="size-4" strokeWidth={1.5} />
                      </td>
                      <td className="h-11 px-3">
                        <Select
                          items={mappingItems}
                          value={mapping[column] ?? ignored}
                          onValueChange={(value) =>
                            setMapping(
                              mapping.map((field, index) => {
                                const picked = value === ignored ? null : (value as ImportField)
                                if (index === column) return picked
                                return field === picked ? null : field
                              }),
                            )
                          }
                        >
                          <SelectTrigger
                            aria-label={`${importDialog.columns.dashboard}, ${header}`}
                            className={`h-8 w-full ${mapping[column] ? '' : 'text-horse-grey'}`}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="max-h-72">
                            {mappingItems.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <p className="flex items-start gap-2 text-horse-grey">
          <CircleAlertIcon className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          {hasNameColumn ? importDialog.duplicateRule : importDialog.noNameColumn}
        </p>
        {importing.isError && (
          <p role="alert" className="text-error">
            {importDialog.failed}
          </p>
        )}
      </div>

      <DialogFooter>
        <AdminButton variant="ghost" onClick={onDone}>
          {importDialog.cancel}
        </AdminButton>
        <AdminButton
          variant="primary"
          disabled={toImport === 0}
          aria-busy={importing.isPending}
          onClick={() => importing.mutate(preview.prospects)}
        >
          {importing.isPending
            ? importDialog.importing
            : toImport === 0
              ? importDialog.nothingToImport
              : importDialog.submit(toImport)}
        </AdminButton>
      </DialogFooter>
    </>
  )
}
