import { useMutation, useQueryClient } from '@tanstack/react-query'

import AdminButton from '@/components/pages/Admin/AdminButton'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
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
      <DialogContent closeLabel={deleteDialog.close} className="max-w-[440px]">
        <DialogHeader>
          <DialogTitle className="truncate">
            {deleteDialog.title(prospects.map((prospect) => prospect.business_name))}
          </DialogTitle>
          <DialogDescription>{deleteDialog.description(count)}</DialogDescription>
        </DialogHeader>
        <div className="px-6 pt-4 pb-6">
          {deleting.isError && (
            <p role="alert" className="text-error">
              {deleteDialog.failed}
            </p>
          )}
        </div>
        <DialogFooter>
          <AdminButton variant="ghost" onClick={onClose}>
            {deleteDialog.cancel}
          </AdminButton>
          <AdminButton
            variant="primary"
            aria-busy={deleting.isPending}
            onClick={() => deleting.mutate(prospects.map((prospect) => prospect.id))}
            className="bg-[#c81e1e] hover:bg-[#a81919]"
          >
            {deleting.isPending ? deleteDialog.deleting : deleteDialog.submit(count)}
          </AdminButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
