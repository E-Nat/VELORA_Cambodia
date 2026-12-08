import { Minus, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CartQuantityControls({
  quantity,
  onDecrement,
  onIncrement,
  onRemove,
  compact = false,
}) {
  const { t } = useTranslation();

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`inline-flex items-center rounded-full border border-line bg-surface-secondary ${
          compact ? 'px-1 py-0.5' : 'px-1.5 py-1'
        }`}
      >
        <button
          type="button"
          onClick={onDecrement}
          aria-label={t('cart.decreaseQty')}
          className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-card hover:text-ink cursor-pointer"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <span className="min-w-8 text-center text-sm font-semibold text-ink">
          {quantity}
        </span>
        <button
          type="button"
          onClick={onIncrement}
          aria-label={t('cart.increaseQty')}
          className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-card hover:text-ink cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={t('cart.removeItem')}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-secondary hover:text-ink cursor-pointer"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
