import { useMutation, useQueryClient } from '@tanstack/react-query'

import AdminButton from '@/components/pages/Admin/AdminButton'
import { BusyLabel } from '@/components/ui/busy-label'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { deleteDialog } from '@/data/admin'
import { deleteProspects, prospectKeys } from '@/lib/api/prospects'
import type { Prospect } from '@/types/apiContract'

export default function DeleteDialog({
  isOpen,
  prospects,
  onClose,
  onDeleted,
}: {
  isOpen: boolean
  prospects: Prospect[]
  onClose: () => void
  onDeleted: (ids: string[]) => void
}) {
  const queryClient = useQueryClient()
  const deleting = useMutation({
    mutationFn: deleteProspects,
    onSuccess: async (_, ids) => {
      await queryClient.invalidateQueries({ queryKey: prospectKeys.all })
      onDeleted(ids)
      onClose()
    },
  })
  const count = prospects.length

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      onOpenChangeComplete={(open) => !open && deleting.reset()}
    >
      <DialogContent closeLabel={deleteDialog.close} className="max-w-[400px]">
        <div className="flex flex-col items-center gap-2 px-8 pt-10 pb-6 text-center">
          <DialogTitle>{deleteDialog.title(count)}</DialogTitle>
          <DialogDescription className="break-words">
            {deleteDialog.description(prospects.map((prospect) => prospect.business_name))}
          </DialogDescription>
          {deleting.isError && (
            <p role="alert" className="text-error">
              {deleteDialog.failed}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 px-8 pb-8">
          <AdminButton className="w-full" onClick={onClose}>
            {deleteDialog.cancel}
          </AdminButton>
          <AdminButton
            variant="primary"
            className="w-full bg-[#c81e1e] hover:bg-[#a81919]"
            aria-busy={deleting.isPending}
            onClick={() => deleting.mutate(prospects.map((prospect) => prospect.id))}
          >
            <BusyLabel isBusy={deleting.isPending} idle={deleteDialog.submit} busy={deleteDialog.deleting} />
          </AdminButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}
