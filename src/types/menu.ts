export type MacroGroupId =
  | 'sushi-nikkei'
  | 'sangucheria'
  | 'compartir-ninos'
  | 'promos'
  | 'cervezas-barra'
  | 'bebidas-cafe'
  | 'dulces-regalos';

export interface Category {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  itemCount: number;
  macroGroup: MacroGroupId;
  macroLabel: string;
  bannerImage: string | null;
}

export interface MenuItem {
  id: string;
  index: number;
  catId: string;
  catIndex: number;
  catName: string;
  title: string;
  description: string;
  rawPrice: string;
  basePrice: number;
  localImage: string | null;
  available: boolean;
  tags: string[];
}

export interface CatalogData {
  storeName: string;
  categories: Category[];
  items: MenuItem[];
}

export interface ModifierOption {
  id: string;
  label: string;
  note?: string;
  priceDelta: number;
}

export interface ModifierGroup {
  id: string;
  title: string;
  type: 'single' | 'multiple';
  required: boolean;
  maxSelect?: number;
  options: ModifierOption[];
}

export interface SelectedModifierEntry {
  groupId: string;
  groupTitle: string;
  optionId: string;
  label: string;
  priceDelta: number;
}

export interface CartItem {
  cartLineId: string;
  item: MenuItem;
  quantity: number;
  unitPrice: number;
  selectedModifiers: SelectedModifierEntry[];
  notes: string;
}

export type ServiceMode = 'Retiro en Local' | 'Delivery' | 'Consumo en Mesa';

export interface OrderCustomerInfo {
  serviceMode: ServiceMode;
  customerName: string;
  addressOrTable: string;
  paymentMethod: string;
  orderNotes: string;
}
