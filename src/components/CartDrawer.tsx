import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { formatCLP } from '../data/modifiers';
import { ServiceMode } from '../types/menu';

const SERVICE_MODES: ServiceMode[] = [
  'Retiro en Local',
  'Delivery',
  'Consumo en Mesa',
];

interface CartDrawerProps {
  onExploreMenu?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onExploreMenu }) => {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    customerInfo,
    setCustomerInfo,
    updateQuantity,
    removeItem,
    clearCart,
    buildWhatsAppMessage,
    getWhatsAppUrl,
  } = useCart();

  const [copied, setCopied] = useState(false);
  const [testWhatsappNumber, setTestWhatsappNumber] = useState('');

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawerOpen, closeDrawer]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  const whatsappHref = getWhatsAppUrl(testWhatsappNumber);

  return (
    <>
      {/* Persistent Mobile Floating Cart Bar */}
      {totalItems > 0 && !isDrawerOpen && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto max-w-md px-4 lg:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-obsidian px-4 py-3.5 text-white shadow-2xl ring-1 ring-white/10 transition-transform active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-carmine text-xs font-bold tabular-nums">
                {totalItems}
              </span>
              <div className="text-left">
                <span className="block text-xs font-bold">Ver tu Pedido</span>
                <span className="block text-xs text-[#D6D3CE]">
                  Listo para enviar por WhatsApp
                </span>
              </div>
            </div>
            <span className="text-base font-bold text-amber-soft tabular-nums">
              {formatCLP(subtotal)}
            </span>
          </button>
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-obsidian/65 backdrop-blur-xs"
          onClick={closeDrawer}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu Pedido para WhatsApp"
            className="flex h-full w-full max-w-lg flex-col bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-subtle bg-white px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian text-white">
                  <ShoppingBag className="h-5 w-5 text-amber-gold" />
                </div>
                <div>
                  <h2 className="font-display text-xl text-ink">
                    Tu Pedido ({totalItems})
                  </h2>
                  <p className="text-xs text-ink-secondary">
                    Arma tu carrito y envíalo directo por WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-subtle bg-canvas text-ink hover:bg-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="rounded-2xl border border-subtle bg-white p-8 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-amber-gold" />
                  <h3 className="font-display mt-3 text-xl text-ink">
                    Tu pedido está vacío
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    Agrega rolls, sándwiches, tablas o bebestibles desde la carta y aquí se armará el resumen para WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      onExploreMenu?.();
                    }}
                    className="mt-5 cursor-pointer rounded-xl bg-carmine px-5 py-2.5 text-sm font-semibold text-white hover:bg-carmine-hover"
                  >
                    Explorar la Carta
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Lines */}
                  <div className="space-y-3">
                    {items.map((line) => (
                      <div
                        key={line.cartLineId}
                        className="rounded-2xl border border-subtle bg-white p-4 shadow-2xs"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-ink uppercase">
                              {line.item.title}
                            </h3>
                            <p className="text-xs text-ink-muted">
                              {line.item.catName}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(line.cartLineId)}
                            aria-label={`Quitar ${line.item.title}`}
                            className="cursor-pointer rounded-lg p-1.5 text-ink-muted hover:bg-section-alt hover:text-carmine"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {line.selectedModifiers.length > 0 && (
                          <p className="mt-2 rounded-lg bg-canvas px-2.5 py-1.5 text-xs leading-relaxed text-ink-secondary">
                            {line.selectedModifiers.map((m) => m.label).join(' · ')}
                          </p>
                        )}

                        {line.notes && (
                          <p className="mt-1.5 text-xs italic text-carmine">
                            Nota: {line.notes}
                          </p>
                        )}

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-lg border border-subtle bg-canvas p-0.5">
                            <button
                              type="button"
                              aria-label="Restar unidad"
                              onClick={() => updateQuantity(line.cartLineId, -1)}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-ink hover:bg-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Sumar unidad"
                              onClick={() => updateQuantity(line.cartLineId, 1)}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-ink hover:bg-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-carmine tabular-nums">
                            {formatCLP(line.unitPrice * line.quantity)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Delivery & Customer Form */}
                  <div className="space-y-4 rounded-2xl border border-subtle bg-white p-4">
                    <div>
                      <span className="block text-xs font-bold tracking-wider text-ink-secondary uppercase">
                        Modalidad de Entrega
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-1.5">
                        {SERVICE_MODES.map((mode) => {
                          const active = customerInfo.serviceMode === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() =>
                                setCustomerInfo((prev) => ({
                                  ...prev,
                                  serviceMode: mode,
                                }))
                              }
                              className={`cursor-pointer rounded-xl px-2 py-2 text-xs font-semibold transition-colors ${
                                active
                                  ? 'bg-obsidian text-white'
                                  : 'border border-subtle bg-canvas text-ink-secondary hover:text-ink'
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="block text-xs font-semibold text-ink-secondary"
                        >
                          Tu Nombre
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          value={customerInfo.customerName}
                          onChange={(e) =>
                            setCustomerInfo((p) => ({
                              ...p,
                              customerName: e.target.value,
                            }))
                          }
                          placeholder="Ej: Camila"
                          className="mt-1 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-sm text-ink focus:border-carmine focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="order-payment"
                          className="block text-xs font-semibold text-ink-secondary"
                        >
                          Medio de Pago
                        </label>
                        <select
                          id="order-payment"
                          value={customerInfo.paymentMethod}
                          onChange={(e) =>
                            setCustomerInfo((p) => ({
                              ...p,
                              paymentMethod: e.target.value,
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-sm text-ink focus:border-carmine focus:outline-none"
                        >
                          {STORE_CONFIG.paymentMethods.map((pm) => (
                            <option key={pm} value={pm}>
                              {pm}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {customerInfo.serviceMode !== 'Retiro en Local' && (
                      <div>
                        <label
                          htmlFor="order-address"
                          className="block text-xs font-semibold text-ink-secondary"
                        >
                          {customerInfo.serviceMode === 'Delivery'
                            ? 'Dirección de envío en Cañete'
                            : 'Número de Mesa'}
                        </label>
                        <input
                          id="order-address"
                          type="text"
                          value={customerInfo.addressOrTable}
                          onChange={(e) =>
                            setCustomerInfo((p) => ({
                              ...p,
                              addressOrTable: e.target.value,
                            }))
                          }
                          placeholder={
                            customerInfo.serviceMode === 'Delivery'
                              ? 'Calle, número y referencia'
                              : 'Ej: Mesa 4'
                          }
                          className="mt-1 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-sm text-ink focus:border-carmine focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="block text-xs font-semibold text-ink-secondary"
                      >
                        Comentarios adicionales (opcional)
                      </label>
                      <input
                        id="order-notes"
                        type="text"
                        value={customerInfo.orderNotes}
                        onChange={(e) =>
                          setCustomerInfo((p) => ({
                            ...p,
                            orderNotes: e.target.value,
                          }))
                        }
                        placeholder="Ej: Palillos extra, soya dulce, sin wasabi..."
                        className="mt-1 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 text-sm text-ink focus:border-carmine focus:outline-none"
                      />
                    </div>

                    {/* Config notice when WHATSAPP_PHONE is blank */}
                    {!STORE_CONFIG.WHATSAPP_PHONE && (
                      <div className="rounded-xl border border-amber-gold/35 bg-amber-soft p-3">
                        <label
                          htmlFor="test-wa-phone"
                          className="block text-xs font-bold text-amber-ink"
                        >
                          WhatsApp del local pendiente de configurar (opcional: ingresa un número de prueba)
                        </label>
                        <input
                          id="test-wa-phone"
                          type="tel"
                          value={testWhatsappNumber}
                          onChange={(e) => setTestWhatsappNumber(e.target.value)}
                          placeholder="Ej: 56912345678 (o déjalo vacío para elegir contacto)"
                          className="mt-1.5 w-full rounded-lg border border-amber-gold/30 bg-white px-2.5 py-1.5 text-xs text-ink focus:border-carmine focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & WhatsApp CTA */}
            {items.length > 0 && (
              <div className="border-t border-subtle bg-white px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <span className="block text-xs text-ink-secondary">
                      Total estimado
                    </span>
                    <span className="text-2xl font-bold text-ink tabular-nums">
                      {formatCLP(subtotal)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="cursor-pointer text-xs font-semibold text-ink-muted hover:text-carmine"
                  >
                    Vaciar carrito
                  </button>
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-subtle bg-canvas px-4 py-3 text-xs font-bold text-ink transition-colors hover:border-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#12703A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enviar Pedido por WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
};
