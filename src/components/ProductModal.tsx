import React, { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, Share2, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { formatCLP, getModifierGroupsForItem } from '../data/modifiers';
import { MenuItem, SelectedModifierEntry } from '../types/menu';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ item, onClose }) => {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyShareLink = async () => {
    if (!item) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('item', item.id);
      await navigator.clipboard.writeText(url.toString());
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const groups = useMemo(() => (item ? getModifierGroupsForItem(item) : []), [item]);

  // Pre-select first option for required single-choice groups
  useEffect(() => {
    if (!item) return;
    setQuantity(1);
    setNotes('');
    const initial: Record<string, string[]> = {};
    for (const g of groups) {
      if (g.type === 'single' && g.required && g.options.length > 0) {
        initial[g.id] = [g.options[0].id];
      } else {
        initial[g.id] = [];
      }
    }
    setSelections(initial);
  }, [item, groups]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const toggleOption = (
    groupId: string,
    optionId: string,
    type: 'single' | 'multiple',
    maxSelect?: number
  ) => {
    setSelections((prev) => {
      const current = prev[groupId] || [];
      if (type === 'single') {
        return { ...prev, [groupId]: [optionId] };
      }
      if (current.includes(optionId)) {
        return { ...prev, [groupId]: current.filter((id) => id !== optionId) };
      }
      if (maxSelect && current.length >= maxSelect) {
        return { ...prev, [groupId]: [...current.slice(1), optionId] };
      }
      return { ...prev, [groupId]: [...current, optionId] };
    });
  };

  const selectedEntries: SelectedModifierEntry[] = [];
  for (const g of groups) {
    const picked = selections[g.id] || [];
    for (const optId of picked) {
      const opt = g.options.find((o) => o.id === optId);
      if (opt) {
        selectedEntries.push({
          groupId: g.id,
          groupTitle: g.title,
          optionId: opt.id,
          label: opt.label,
          priceDelta: opt.priceDelta,
        });
      }
    }
  }

  const modsSum = selectedEntries.reduce((acc, m) => acc + m.priceDelta, 0);
  const unitPrice = (item.basePrice > 0 ? item.basePrice : 0) + modsSum;
  const totalPrice = unitPrice * quantity;

  const missingRequiredGroup = groups.find(
    (g) => g.required && (selections[g.id] || []).length === 0
  );

  const handleConfirm = () => {
    if (!item.available || missingRequiredGroup) return;
    addItem(item, quantity, selectedEntries, notes);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-canvas shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative h-52 w-full shrink-0 bg-obsidian sm:h-60">
          {item.localImage ? (
            <img
              src={item.localImage}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-obsidian">
              <img
                src={STORE_CONFIG.logoPath}
                alt="Fusión Newen"
                className="h-20 w-20 rounded-full border border-white/20 object-cover opacity-70"
              />
              <span className="mt-2 text-xs font-semibold tracking-widest text-[#D6D3CE] uppercase">
                {item.catName}
              </span>
            </div>
          )}
          <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              aria-label="Copiar enlace directo del producto"
              title="Copiar enlace directo"
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-obsidian/80 px-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-obsidian"
            >
              {linkCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Compartir</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle del producto"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-obsidian/80 text-white backdrop-blur-xs transition-colors hover:bg-carmine"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <span className="absolute bottom-3 left-4 rounded-full bg-obsidian/85 px-3 py-1 text-xs font-semibold text-white">
            {item.catName}
          </span>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <h2
              id="product-modal-title"
              className="font-display text-2xl leading-tight text-ink"
            >
              {item.title}
            </h2>
            {item.basePrice > 0 && (
              <span className="shrink-0 text-lg font-bold text-carmine tabular-nums">
                {formatCLP(item.basePrice)}
              </span>
            )}
          </div>

          {item.description && (
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {item.description}
            </p>
          )}

          {/* Modifiers */}
          {groups.length > 0 && (
            <div className="mt-6 space-y-5">
              {groups.map((group) => {
                const picked = selections[group.id] || [];
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-subtle bg-white p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-ink">
                        {group.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          group.required
                            ? 'bg-carmine/10 text-carmine'
                            : 'bg-section-alt text-ink-secondary'
                        }`}
                      >
                        {group.required
                          ? group.maxSelect
                            ? `Elige hasta ${group.maxSelect}`
                            : 'Obligatorio'
                          : 'Opcional'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {group.options.map((opt) => {
                        const isSelected = picked.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              toggleOption(group.id, opt.id, group.type, group.maxSelect)
                            }
                            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                              isSelected
                                ? 'border-carmine bg-carmine/6 text-ink'
                                : 'border-subtle bg-canvas/50 text-ink hover:border-ink/30'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                                  group.type === 'single' ? 'rounded-full' : 'rounded-md'
                                } ${
                                  isSelected
                                    ? 'border-carmine bg-carmine text-white'
                                    : 'border-ink-muted/50 bg-white'
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3" />}
                              </span>
                              <div>
                                <span className="font-medium">{opt.label}</span>
                                {opt.note && (
                                  <span className="ml-2 rounded bg-amber-soft px-1.5 py-0.5 text-xs font-semibold text-amber-ink">
                                    {opt.note}
                                  </span>
                                )}
                              </div>
                            </div>

                            <span className="shrink-0 text-xs font-bold text-ink-secondary tabular-nums">
                              {opt.priceDelta === 0
                                ? 'Incluido'
                                : item.basePrice === 0 && group.required
                                  ? formatCLP(opt.priceDelta)
                                  : `+${formatCLP(opt.priceDelta)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Special Notes */}
          <div className="mt-5">
            <label
              htmlFor="item-notes"
              className="block text-xs font-bold tracking-wider text-ink-secondary uppercase"
            >
              Notas para cocina / barra (opcional)
            </label>
            <textarea
              id="item-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: Sin cebollín, salsa aparte, punto de carne..."
              className="mt-1.5 w-full rounded-xl border border-subtle bg-white px-3.5 py-2.5 text-sm text-ink placeholder-ink-muted focus:border-carmine focus:outline-none"
            />
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="border-t border-subtle bg-white px-5 py-4 sm:px-6">
          {missingRequiredGroup && (
            <p className="mb-2 text-xs font-semibold text-carmine">
              Selecciona al menos una opción en “{missingRequiredGroup.title}”.
            </p>
          )}
          <div className="flex items-center gap-3">
            {/* Stepper */}
            <div className="flex items-center rounded-xl border border-subtle bg-canvas p-1">
              <button
                type="button"
                aria-label="Disminuir cantidad"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-ink hover:bg-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-ink tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-ink hover:bg-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!item.available || Boolean(missingRequiredGroup)}
              onClick={handleConfirm}
              className="flex flex-1 cursor-pointer items-center justify-between rounded-xl bg-carmine px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-carmine-hover disabled:cursor-not-allowed disabled:bg-subtle disabled:text-ink-muted"
            >
              <span>{item.available ? 'Agregar al pedido' : 'No disponible'}</span>
              <span className="tabular-nums">{formatCLP(totalPrice)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
