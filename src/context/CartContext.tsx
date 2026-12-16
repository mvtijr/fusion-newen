import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatCLP, getDisplayPriceInfo } from '../data/modifiers';
import { CartItem, MenuItem, OrderCustomerInfo, SelectedModifierEntry } from '../types/menu';

const STORAGE_KEY = 'fusion_newen_cart_v1';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  customerInfo: OrderCustomerInfo;
  setCustomerInfo: React.Dispatch<React.SetStateAction<OrderCustomerInfo>>;
  addItem: (
    item: MenuItem,
    quantity?: number,
    selectedModifiers?: SelectedModifierEntry[],
    notes?: string
  ) => void;
  updateQuantity: (cartLineId: string, delta: number) => void;
  removeItem: (cartLineId: string) => void;
  clearCart: () => void;
  buildWhatsAppMessage: () => string;
  getWhatsAppUrl: (customPhoneOverride?: string) => string;
}

const DEFAULT_CUSTOMER_INFO: OrderCustomerInfo = {
  serviceMode: 'Retiro en Local',
  customerName: '',
  addressOrTable: '',
  paymentMethod: 'Transferencia',
  orderNotes: '',
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<OrderCustomerInfo>(DEFAULT_CUSTOMER_INFO);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addItem = (
    item: MenuItem,
    quantity = 1,
    selectedModifiers: SelectedModifierEntry[] = [],
    notes = ''
  ) => {
    const modsTotal = selectedModifiers.reduce((acc, m) => acc + m.priceDelta, 0);
    const effectiveBase =
      item.basePrice > 0
        ? item.basePrice
        : selectedModifiers.length > 0
          ? 0
          : getDisplayPriceInfo(item).startingPrice;
    const unitPrice = effectiveBase + modsTotal;

    const signature = JSON.stringify({
      id: item.id,
      mods: selectedModifiers.map((m) => `${m.groupId}:${m.optionId}`).sort(),
      notes: notes.trim(),
    });

    setItems((prev) => {
      const existingIdx = prev.findIndex((line) => line.cartLineId === signature);
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          cartLineId: signature,
          item,
          quantity,
          unitPrice,
          selectedModifiers,
          notes: notes.trim(),
        },
      ];
    });
  };

  const updateQuantity = (cartLineId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((line) =>
          line.cartLineId === cartLineId
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const removeItem = (cartLineId: string) => {
    setItems((prev) => prev.filter((line) => line.cartLineId !== cartLineId));
  };

  const clearCart = () => setItems([]);

  const totalItems = useMemo(
    () => items.reduce((sum, line) => sum + line.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
    [items]
  );

  const buildWhatsAppMessage = () => {
    const lines: string[] = [
      `*PEDIDO WEB — ${STORE_CONFIG.storeName.toUpperCase()}*`,
      `Modalidad: ${customerInfo.serviceMode}`,
    ];
    if (customerInfo.customerName.trim()) {
      lines.push(`Cliente: ${customerInfo.customerName.trim()}`);
    }
    if (customerInfo.addressOrTable.trim()) {
      const label =
        customerInfo.serviceMode === 'Delivery'
          ? 'Dirección'
          : customerInfo.serviceMode === 'Consumo en Mesa'
            ? 'Mesa'
            : 'Referencia';
      lines.push(`${label}: ${customerInfo.addressOrTable.trim()}`);
    }
    lines.push('────────────────────────');

    for (const line of items) {
      const lineTotal = formatCLP(line.unitPrice * line.quantity);
      lines.push(`• ${line.quantity}x ${line.item.title} (${lineTotal})`);
      if (line.selectedModifiers.length > 0) {
        const grouped = line.selectedModifiers
          .map((m) =>
            m.priceDelta > 0 && line.item.basePrice > 0
              ? `${m.label} (+${formatCLP(m.priceDelta)})`
              : m.label
          )
          .join(' · ');
        lines.push(`  ↳ ${grouped}`);
      }
      if (line.notes) {
        lines.push(`  ↳ Nota: ${line.notes}`);
      }
    }

    lines.push('────────────────────────');
    lines.push(`*TOTAL ESTIMADO: ${formatCLP(subtotal)}*`);
    lines.push(`Medio de pago: ${customerInfo.paymentMethod}`);
    if (customerInfo.orderNotes.trim()) {
      lines.push(`Comentarios: ${customerInfo.orderNotes.trim()}`);
    }
    return lines.join('\n');
  };

  const getWhatsAppUrl = (customPhoneOverride?: string) => {
    const cleanOverride = (customPhoneOverride || '').replace(/[^\d]/g, '');
    const cleanConfig = STORE_CONFIG.WHATSAPP_PHONE.replace(/[^\d]/g, '');
    const phone = cleanOverride || cleanConfig;
    const text = encodeURIComponent(buildWhatsAppMessage());
    return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        customerInfo,
        setCustomerInfo,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        buildWhatsAppMessage,
        getWhatsAppUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
