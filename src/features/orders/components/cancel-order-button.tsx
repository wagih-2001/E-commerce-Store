'use client';

import { useState } from 'react';
import { Ban } from 'lucide-react';
import { ConfirmDialog } from '@/shared/components/ui/confirm-dialog';
import { getApiError } from '@/shared/api/error-handler';
import { useCancelOrder } from '../hooks/use-orders';

export function CancelOrderButton({
  orderId,
  orderStatus,
  compact = false
}: {
  orderId: string;
  orderStatus?: string;
  compact?: boolean;
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const cancelOrder = useCancelOrder();
  const canCancel = ['PENDING', 'CONFIRMED'].includes(
    orderStatus?.toUpperCase() ?? ''
  );

  if (!canCancel) return null;

  function confirmCancellation() {
    cancelOrder.mutate(orderId, {
      onSuccess: () => setDialogOpen(false)
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setDialogOpen(true)}
        className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 text-sm font-medium text-red-700 transition hover:bg-red-50 ${compact ? 'shrink-0' : ''}`}
      >
        <Ban size={15} /> Cancel order
      </button>
      {cancelOrder.isError && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {getApiError(cancelOrder.error)}
        </p>
      )}
      <ConfirmDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={confirmCancellation}
        title="Cancel this order?"
        description="This order will be marked as cancelled. You can’t undo this action."
        confirmText="Cancel order"
        cancelText="Keep order"
        loading={cancelOrder.isPending}
      />
    </>
  );
}
