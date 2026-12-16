import { MenuItem, ModifierGroup } from '../types/menu';

export function formatCLP(amount: number): string {
  return '$' + amount.toLocaleString('es-CL');
}

const ROLL_WRAP_GROUP: ModifierGroup = {
  id: 'wrap-roll',
  title: 'Escoge tu Envoltura',
  type: 'single',
  required: true,
  options: [
    { id: 'nori', label: 'Nori', priceDelta: 0 },
    { id: 'sesamo', label: 'Sésamo', priceDelta: 0 },
    { id: 'panko', label: 'Panko', priceDelta: 0 },
    { id: 'palta', label: 'Palta', priceDelta: 600 },
    { id: 'queso-crema', label: 'Queso Crema', priceDelta: 600 },
    { id: 'jamon-serrano', label: 'Jamón Serrano', priceDelta: 1000 },
  ],
};

const SIN_ARROZ_WRAP_GROUP: ModifierGroup = {
  id: 'wrap-sin-arroz',
  title: 'Escoge tu Envoltura',
  type: 'single',
  required: true,
  options: [
    { id: 'panko', label: 'Panko', priceDelta: 0 },
    { id: 'palta', label: 'Palta', priceDelta: 600 },
    { id: 'queso-crema', label: 'Queso Crema', priceDelta: 600 },
    { id: 'jamon-serrano', label: 'Jamón Serrano', priceDelta: 1000 },
  ],
};

const ACEVICHADO_GROUP: ModifierGroup = {
  id: 'acevichado',
  title: 'Acevicha tu Roll',
  type: 'multiple',
  required: false,
  options: [{ id: 'acevichado', label: '+ Acevichado', priceDelta: 3500 }],
};

const SIN_NORI_GROUP: ModifierGroup = {
  id: 'sin-nori',
  title: 'Opción Sin Nori',
  type: 'multiple',
  required: false,
  options: [{ id: 'sin-nori', label: 'Sin Nori', priceDelta: 500 }],
};

const CUSTOM_ROLL_PROTEIN: ModifierGroup = {
  id: 'custom-protein',
  title: 'Elige tu Proteína',
  type: 'single',
  required: true,
  options: [
    { id: 'salmon', label: 'Salmón', priceDelta: 0 },
    { id: 'camaron-ecu', label: 'Camarón Ecuatoriano', priceDelta: 0 },
    { id: 'pollo-apanado', label: 'Pollo Apanado', priceDelta: 0 },
    { id: 'camaron-apanado', label: 'Camarón Apanado', priceDelta: 0 },
    { id: 'seytan', label: 'Seitán', note: 'Vegano', priceDelta: 0 },
  ],
};

const CUSTOM_ROLL_EXTRA_PROTEIN: ModifierGroup = {
  id: 'custom-extra-protein',
  title: 'Proteína Extra (Opcional)',
  type: 'multiple',
  required: false,
  options: [
    { id: 'extra-salmon', label: 'Salmón', priceDelta: 1000 },
    { id: 'extra-camaron-ecu', label: 'Camarón Ecuatoriano', priceDelta: 1000 },
    { id: 'extra-camaron-ap', label: 'Camarón Apanado', priceDelta: 1000 },
    { id: 'extra-pollo', label: 'Pollo Apanado', priceDelta: 1000 },
    { id: 'extra-seytan', label: 'Seitán / Kanikama', priceDelta: 1000 },
  ],
};

const CUSTOM_ROLL_ACCOMP: ModifierGroup = {
  id: 'custom-accomp',
  title: 'Acompañamientos (hasta 2 incluidos)',
  type: 'multiple',
  required: true,
  maxSelect: 2,
  options: [
    { id: 'queso-crema', label: 'Queso Crema', priceDelta: 0 },
    { id: 'palta', label: 'Palta', priceDelta: 0 },
    { id: 'morron', label: 'Morrón', priceDelta: 0 },
    { id: 'cebollin', label: 'Cebollín', priceDelta: 0 },
    { id: 'choclito', label: 'Choclito Baby', priceDelta: 0 },
    { id: 'champinones', label: 'Champiñones', priceDelta: 0 },
    { id: 'palmitos', label: 'Palmitos', priceDelta: 0 },
    { id: 'aceitunas', label: 'Aceitunas', priceDelta: 0 },
  ],
};

const SANDWICH_PROTEIN_GROUP: ModifierGroup = {
  id: 'sandwich-protein',
  title: 'Elige la Proteína',
  type: 'single',
  required: true,
  options: [
    { id: 'lomito', label: 'Lomito de Cerdo', priceDelta: 0 },
    { id: 'ave', label: 'Pechuga de Ave', priceDelta: 0 },
    { id: 'mechada', label: 'Carne Mechada', priceDelta: 400 },
    { id: 'burger', label: 'Burger Casera', priceDelta: 400 },
    { id: 'seytan', label: 'Seitán', note: 'Vegetariano', priceDelta: 400 },
    { id: 'churrasco', label: 'Churrasco Vacuno', priceDelta: 400 },
  ],
};

const SANDWICH_EXTRAS_GROUP: ModifierGroup = {
  id: 'sandwich-extras',
  title: 'Agregados Extras',
  type: 'multiple',
  required: false,
  options: [
    { id: 'aji', label: 'Ají Verde', priceDelta: 500 },
    { id: 'tomate', label: 'Tomate', priceDelta: 1000 },
    { id: 'porotos', label: 'Porotos Verdes', priceDelta: 1000 },
    { id: 'huevo', label: 'Huevo Frito', priceDelta: 1000 },
    { id: 'pepinillos', label: 'Pepinillos', priceDelta: 1000 },
    { id: 'chucrut', label: 'Chucrut', priceDelta: 1000 },
    { id: 'lechuga', label: 'Lechuga', priceDelta: 1000 },
    { id: 'aceitunas', label: 'Aceitunas Negras', priceDelta: 1000 },
    { id: 'choclo', label: 'Choclo', priceDelta: 1000 },
    { id: 'palta', label: 'Palta', priceDelta: 1500 },
    { id: 'cebolla', label: 'Cebolla Caramelizada', priceDelta: 1500 },
    { id: 'queso', label: 'Queso', priceDelta: 1500 },
    { id: 'aros', label: 'Aros de Cebolla', priceDelta: 1500 },
    { id: 'champinon', label: 'Champiñón', priceDelta: 1500 },
    { id: 'tocino', label: 'Tocino', priceDelta: 1500 },
  ],
};

const SANDWICH_PREPS_GROUP: ModifierGroup = {
  id: 'sandwich-preps',
  title: 'Opciones de Preparación',
  type: 'multiple',
  required: false,
  options: [
    { id: 'papas-fritas', label: '+ Papas Fritas', priceDelta: 1000 },
    { id: 'al-plato', label: 'Transformar al plato con papas fritas', priceDelta: 1000 },
    { id: 'sin-mayo', label: 'Sin Mayo', priceDelta: 0 },
  ],
};

const COMPLETO_PROTEIN_GROUP: ModifierGroup = {
  id: 'completo-protein',
  title: 'Elige Proteína / Base',
  type: 'single',
  required: true,
  options: [
    { id: 'llanquihue', label: 'Completo Llanquihue', note: '17 cm', priceDelta: 0 },
    { id: 'as-mechada', label: 'As Mechada', priceDelta: 1000 },
    { id: 'as-seytan', label: 'As Seitán', note: 'Vegetariano', priceDelta: 1000 },
    { id: 'as-churrasco', label: 'As Churrasco Vacuno', priceDelta: 1000 },
  ],
};

const COMPLETO_EXTRAS_GROUP: ModifierGroup = {
  id: 'completo-extras',
  title: 'Agregados Extras',
  type: 'multiple',
  required: false,
  options: [
    { id: 'aji', label: 'Ají Verde', priceDelta: 300 },
    { id: 'porotos', label: 'Porotos Verdes', priceDelta: 600 },
    { id: 'aceitunas', label: 'Aceitunas Negras', priceDelta: 600 },
    { id: 'tomate', label: 'Tomate', priceDelta: 600 },
    { id: 'chucrut', label: 'Chucrut', priceDelta: 600 },
    { id: 'lechuga', label: 'Lechuga', priceDelta: 600 },
    { id: 'choclo', label: 'Choclo', priceDelta: 600 },
    { id: 'pepinillos', label: 'Pepinillos', priceDelta: 600 },
    { id: 'huevo', label: 'Huevo Frito', priceDelta: 1000 },
    { id: 'cebolla', label: 'Cebolla Caramelizada', priceDelta: 1000 },
    { id: 'palta', label: 'Palta', priceDelta: 1000 },
    { id: 'aros', label: 'Aros de Cebolla', priceDelta: 1000 },
    { id: 'queso', label: 'Queso', priceDelta: 1000 },
    { id: 'queso-vegano-not-mayo', label: 'Queso Vegano + Not Mayo', priceDelta: 1500 },
    { id: 'champinon', label: 'Champiñón', priceDelta: 1000 },
    { id: 'tocino', label: 'Tocino', priceDelta: 1000 },
  ],
};

const COMPLETO_PREPS_GROUP: ModifierGroup = {
  id: 'completo-preps',
  title: 'Acompañamientos y Mayo',
  type: 'multiple',
  required: false,
  options: [
    { id: 'papas-fritas', label: '+ Papas Fritas', priceDelta: 1000 },
    { id: 'sin-mayo', label: 'Sin Mayo', priceDelta: 0 },
  ],
};

const MAYO_CHOICE_GROUP: ModifierGroup = {
  id: 'mayo-choice',
  title: 'Mayonesa',
  type: 'single',
  required: true,
  options: [
    { id: 'mayo-casera', label: 'Mayo casera', priceDelta: 0 },
    { id: 'mayo-merken', label: 'Mayo merkén', priceDelta: 0 },
    { id: 'sin-mayo', label: 'Sin mayo', priceDelta: 0 },
  ],
};

const HOUSE_ROLL_CHOICES = [
  { id: 'salmon-queso-cebollin', label: 'Salmón, Queso, Cebollín', priceDelta: 0 },
  { id: 'salmon-queso-palta', label: 'Salmón, Queso, Palta', priceDelta: 0 },
  { id: 'camaron-queso-palmito', label: 'Camarón, Queso, Palmito', priceDelta: 0 },
  { id: 'camaron-queso-palta', label: 'Camarón, Queso, Palta', priceDelta: 0 },
  { id: 'camaron-ap-palta-queso', label: 'Camarón Apanado, Palta, Queso', priceDelta: 0 },
  { id: 'pollo-queso-palta', label: 'Pollo, Queso, Palta', priceDelta: 0 },
  { id: 'pollo-queso-morron', label: 'Pollo, Queso, Morrón', priceDelta: 0 },
  { id: 'pollo-morron-champi', label: 'Pollo, Morrón, Champiñón', priceDelta: 0 },
  { id: 'veggie', label: 'Queso, Palta, Choclito, Morrón', note: 'Vegetariano', priceDelta: 0 },
  { id: 'palmito-vegano', label: 'Palmito Apanado, Palta, Cebollín, Morrón', note: 'Vegano', priceDelta: 0 },
  { id: 'seytan-vegano', label: 'Seitán, Palta y Cebollín', note: 'Vegano', priceDelta: 0 },
];

const SCHOP_MICHELADA_GROUP: ModifierGroup = {
  id: 'michelada',
  title: 'Agrega Michelada / Chelada (Opcional)',
  type: 'single',
  required: false,
  options: [
    { id: 'sin-michelada', label: 'Schop Tradicional (sin agregado)', priceDelta: 0 },
    {
      id: 'base-michelada',
      label: 'Base Michelada',
      note: 'Limón natural, sal rosada y merkén',
      priceDelta: 1000,
    },
    {
      id: 'michelada-todo',
      label: 'Michelada con Todo',
      note: 'Limón, sal, merkén, tabasco y salsa inglesa',
      priceDelta: 1500,
    },
    {
      id: 'base-chelada',
      label: 'Base Chelada',
      note: 'Limón natural y sal rosada',
      priceDelta: 1000,
    },
  ],
};

const PAPITAS_EXTRAS_GROUP: ModifierGroup = {
  id: 'papitas-extras',
  title: 'Agregados Extra',
  type: 'multiple',
  required: false,
  options: [
    { id: 'palta', label: 'Más Palta', priceDelta: 1500 },
    { id: 'cebolla', label: 'Más Cebolla Caramelizada', priceDelta: 1500 },
    { id: 'champi', label: 'Más Champiñones', priceDelta: 1500 },
    { id: 'queso', label: 'Más Queso Derretido', priceDelta: 1500 },
    { id: 'tocino', label: 'Más Tocino', priceDelta: 1500 },
    { id: 'aceitunas', label: 'Más Aceitunas Negras', priceDelta: 1000 },
    { id: 'choclo', label: 'Más Choclo', priceDelta: 1000 },
    { id: 'pepinillos', label: 'Más Pepinillos', priceDelta: 1000 },
    { id: 'huevo', label: 'Más Huevo Frito', priceDelta: 1000 },
    { id: 'camaron', label: 'Más Camarón Ecuatoriano', priceDelta: 3000 },
    { id: 'mechada', label: 'Más Mechada', priceDelta: 3000 },
  ],
};

export function getModifierGroupsForItem(item: MenuItem): ModifierGroup[] {
  const titleL = item.title.toLowerCase();

  // 1. Specific zero-base & builder items first
  if (titleL === 'arma tu sándwich' || titleL === 'arma tu sandwich') {
    return [
      {
        id: 'arma-sandwich-base',
        title: 'Elige tu Base',
        type: 'single',
        required: true,
        options: [
          { id: 'lomito', label: 'Lomito', priceDelta: 7000 },
          { id: 'pechuga-ave', label: 'Pechuga de Ave', priceDelta: 7000 },
          { id: 'mechada', label: 'Mechada', priceDelta: 7500 },
          { id: 'burger-casera', label: 'Burger Casera', priceDelta: 7500 },
          { id: 'seytan', label: 'Seitán', note: 'Vegetariano', priceDelta: 7500 },
          { id: 'churrasco', label: 'Churrasco Vacuno', priceDelta: 7500 },
        ],
      },
      { ...SANDWICH_EXTRAS_GROUP, id: 'arma-sandwich-ing', title: 'Elige tus Ingredientes' },
      {
        id: 'arma-sandwich-papas',
        title: 'Acompañamiento',
        type: 'multiple',
        required: false,
        options: [{ id: 'papas-fritas', label: '+ Papas Fritas', priceDelta: 1000 }],
      },
      MAYO_CHOICE_GROUP,
    ];
  }

  if (titleL === 'arma tu completo') {
    return [
      {
        id: 'arma-completo-base',
        title: 'Elige tu Base',
        type: 'single',
        required: true,
        options: [
          { id: 'completo', label: 'Completo Llanquihue', priceDelta: 2500 },
          { id: 'as-mechada', label: 'As Mechada', priceDelta: 3000 },
          { id: 'seytan', label: 'As Seitán', note: 'Vegetariano', priceDelta: 3000 },
          { id: 'as-churrasco', label: 'As Churrasco Vacuno', priceDelta: 3000 },
        ],
      },
      { ...COMPLETO_EXTRAS_GROUP, id: 'arma-completo-ing', title: 'Elige tus Ingredientes' },
      {
        id: 'arma-completo-papas',
        title: 'Acompañamiento',
        type: 'multiple',
        required: false,
        options: [{ id: 'papas-fritas', label: '+ Papas Fritas', priceDelta: 1000 }],
      },
      MAYO_CHOICE_GROUP,
    ];
  }

  if (item.id.includes('vino-blanco') || item.id.includes('vino-tinto')) {
    return [
      {
        id: 'vino-formato',
        title: 'Copa o Botella',
        type: 'single',
        required: true,
        options: [
          { id: 'botellin', label: 'Botellín Santa Rita 187cc', priceDelta: 3000 },
          { id: 'botella', label: 'Botella Casillero del Diablo 750ml', priceDelta: 10900 },
        ],
      },
    ];
  }

  if (item.id.includes('late-harvest')) {
    return [
      {
        id: 'late-formato',
        title: 'Copa o Botella',
        type: 'single',
        required: true,
        options: [
          { id: 'copa', label: 'Copa', priceDelta: 3500 },
          { id: 'botella', label: 'Botella', priceDelta: 7000 },
        ],
      },
    ];
  }

  if (item.id.includes('piscola-nacional')) {
    return [
      {
        id: 'pisco-marca',
        title: 'Elige tu Pisco',
        type: 'single',
        required: true,
        options: [
          { id: 'mistral', label: 'Mistral', priceDelta: 4500 },
          { id: 'mistral-40', label: 'Mistral Añejado 40°', priceDelta: 4500 },
          { id: 'alto-carmen', label: 'Alto del Carmen', priceDelta: 4500 },
          { id: 'alto-roble', label: 'Alto del Carmen Roble', priceDelta: 4500 },
          { id: 'horcon', label: 'Horcón Quemado', priceDelta: 4500 },
          { id: 'horcon-reserva', label: 'Horcón Quemado Reserva', priceDelta: 4500 },
        ],
      },
    ];
  }

  if (item.id.includes('jack-daniels')) {
    return [
      {
        id: 'jack-variedad',
        title: 'Variedad Jack Daniel’s',
        type: 'single',
        required: true,
        options: [
          { id: 'black-7', label: 'Old No. 7 Black', priceDelta: 6500 },
          { id: 'apple', label: 'Tennessee Apple', priceDelta: 7000 },
          { id: 'honey', label: 'Tennessee Honey', priceDelta: 7000 },
        ],
      },
    ];
  }

  if (item.catId === 'section-tarjeta-de-regalo') {
    return [
      {
        id: 'gift-amount',
        title: 'Selecciona el Monto de la Tarjeta',
        type: 'single',
        required: true,
        options: [
          { id: 'g-10000', label: 'Tarjeta de Regalo $10.000', priceDelta: 10000 },
          { id: 'g-15000', label: 'Tarjeta de Regalo $15.000', priceDelta: 15000 },
          { id: 'g-20000', label: 'Tarjeta de Regalo $20.000', priceDelta: 20000 },
          { id: 'g-25000', label: 'Tarjeta de Regalo $25.000', priceDelta: 25000 },
          { id: 'g-30000', label: 'Tarjeta de Regalo $30.000', priceDelta: 30000 },
          { id: 'g-48000', label: 'Tarjeta de Regalo $48.000', priceDelta: 48000 },
        ],
      },
    ];
  }

  // 2. Custom Roll & Custom Handroll
  if (item.catId === 'section-arma-tu-roll') {
    return [
      CUSTOM_ROLL_PROTEIN,
      CUSTOM_ROLL_ACCOMP,
      CUSTOM_ROLL_EXTRA_PROTEIN,
      ROLL_WRAP_GROUP,
      ACEVICHADO_GROUP,
      SIN_NORI_GROUP,
    ];
  }

  if (titleL.includes('arma tu handroll')) {
    return [
      CUSTOM_ROLL_PROTEIN,
      CUSTOM_ROLL_ACCOMP,
      {
        ...CUSTOM_ROLL_EXTRA_PROTEIN,
        options: CUSTOM_ROLL_EXTRA_PROTEIN.options.map((o) =>
          o.id === 'extra-seytan' ? { ...o, label: 'Kanikama' } : o
        ),
      },
      SIN_NORI_GROUP,
    ];
  }

  // 3. Sushi Rolls & Copones
  if (item.catId === 'section-sushi-rolls') {
    if (titleL.includes('copón')) {
      return [
        {
          id: 'copon-salsa',
          title: 'Elige tu Salsa',
          type: 'single',
          required: true,
          options: [
            { id: 'soya', label: 'Salsa de Soya', priceDelta: 0 },
            { id: 'agridulce', label: 'Salsa Agridulce', priceDelta: 0 },
          ],
        },
      ];
    }
    return [ROLL_WRAP_GROUP, ACEVICHADO_GROUP, SIN_NORI_GROUP];
  }

  if (item.catId === 'section-sushi-sin-arroz') {
    return [SIN_ARROZ_WRAP_GROUP, ACEVICHADO_GROUP];
  }

  if (item.catId === 'section-handroll-de-la-casa' && !titleL.includes('junaeb')) {
    return [SIN_NORI_GROUP];
  }

  if (titleL.includes('torta de sushi')) {
    return [1, 2, 3, 4, 5, 6].map((n) => ({
      id: `torta-roll-${n}`,
      title: `Elige Roll ${n} (en Panko)`,
      type: 'single' as const,
      required: true,
      options: HOUSE_ROLL_CHOICES,
    }));
  }

  if (item.catId === 'section-sushi-bowls') {
    return [
      {
        id: 'bowl-protein',
        title: 'Escoge tu Proteína',
        type: 'single',
        required: true,
        options: [
          { id: 'veggie', label: 'Vegetariano (Aceitunas y Palmitos)', priceDelta: 0 },
          { id: 'pollo', label: 'Pollo Apanado', priceDelta: 600 },
          { id: 'seytan', label: 'Seitán', note: 'Vegetariano', priceDelta: 600 },
          { id: 'camaron', label: 'Camarón Apanado', priceDelta: 1600 },
        ],
      },
      {
        id: 'bowl-salsa',
        title: 'Elige tu Salsa',
        type: 'single',
        required: true,
        options: [
          { id: 'soya', label: 'Salsa de Soya', priceDelta: 0 },
          { id: 'agridulce', label: 'Salsa Agridulce', priceDelta: 0 },
          { id: 'mayo-verde', label: 'Mayo Verde', priceDelta: 0 },
        ],
      },
      {
        id: 'bowl-extras',
        title: 'Agregado Extra Bowl',
        type: 'multiple',
        required: false,
        options: [
          { id: 'extra-pollo', label: 'Extra Pollo', priceDelta: 2000 },
          { id: 'extra-seytan', label: 'Extra Seitán', priceDelta: 2000 },
          { id: 'extra-camaron', label: 'Extra Camarón Apanado', priceDelta: 3000 },
          { id: 'extra-salmon', label: 'Extra Salmón', priceDelta: 3000 },
          { id: 'extra-palta', label: 'Extra Palta', priceDelta: 1500 },
          { id: 'extra-queso', label: 'Extra Queso Crema', priceDelta: 1500 },
          { id: 'extra-champi', label: 'Extra Champiñones', priceDelta: 1500 },
          { id: 'extra-pepinillos', label: 'Extra Pepinillos', priceDelta: 1000 },
          { id: 'extra-aceitunas', label: 'Extra Aceitunas Negras', priceDelta: 1000 },
          { id: 'extra-palmitos', label: 'Extra Palmitos', priceDelta: 1000 },
        ],
      },
    ];
  }

  // 4. Sándwiches & Completos
  if (item.catId === 'section-sandwich') {
    return [SANDWICH_PROTEIN_GROUP, SANDWICH_EXTRAS_GROUP, SANDWICH_PREPS_GROUP];
  }

  if (item.catId === 'section-completos') {
    if (titleL.includes('hot dog')) {
      return [MAYO_CHOICE_GROUP];
    }
    return [COMPLETO_PROTEIN_GROUP, COMPLETO_EXTRAS_GROUP, COMPLETO_PREPS_GROUP];
  }

  // 5. Tablas & Para Dos o Más
  if (titleL.includes('tabla fusión')) {
    return [
      { id: 'tf-r1', title: 'Elige tu Roll 1', type: 'single', required: true, options: HOUSE_ROLL_CHOICES },
      { id: 'tf-w1', title: 'Cobertura Roll 1', type: 'single', required: true, options: ROLL_WRAP_GROUP.options.map((o) => ({ ...o, priceDelta: 0 })) },
      { id: 'tf-r2', title: 'Elige tu Roll 2', type: 'single', required: true, options: HOUSE_ROLL_CHOICES },
      { id: 'tf-w2', title: 'Cobertura Roll 2', type: 'single', required: true, options: ROLL_WRAP_GROUP.options.map((o) => ({ ...o, priceDelta: 0 })) },
      {
        id: 'tf-sinnori',
        title: 'Opción Sin Nori',
        type: 'multiple',
        required: false,
        options: [
          { id: 'sn1', label: 'Sin Nori Roll 1', priceDelta: 500 },
          { id: 'sn2', label: 'Sin Nori Roll 2', priceDelta: 500 },
        ],
      },
    ];
  }

  if (titleL.includes('tabla newen')) {
    return [
      { id: 'tn-r1', title: 'Elige tu Roll Acevichado', type: 'single', required: true, options: HOUSE_ROLL_CHOICES },
      { id: 'tn-w1', title: 'Cobertura Roll Acevichado', type: 'single', required: true, options: ROLL_WRAP_GROUP.options.map((o) => ({ ...o, priceDelta: 0 })) },
      {
        id: 'tn-sa',
        title: 'Elige tu Roll Sin Arroz',
        type: 'single',
        required: true,
        options: [
          { id: 'sa1', label: 'S/A Salmón, Camarón Apanado, Palta, Queso', priceDelta: 0 },
          { id: 'sa2', label: 'S/A Kanikama, Camarón Apanado, Palta, Queso', priceDelta: 0 },
          { id: 'sa3', label: 'S/A Pollo Apanado, Camarón Apanado, Palta, Queso', priceDelta: 0 },
          { id: 'sa4', label: 'S/A Pollo, Queso, Palta, Morrón, Choclito Baby', priceDelta: 0 },
          { id: 'sa5', label: 'S/A Palmito Apanado, Palta, Cebollín, Morrón', note: 'Vegano', priceDelta: 0 },
        ],
      },
      { id: 'tn-w2', title: 'Cobertura Roll Sin Arroz', type: 'single', required: true, options: SIN_ARROZ_WRAP_GROUP.options.map((o) => ({ ...o, priceDelta: 0 })) },
      SIN_NORI_GROUP,
    ];
  }

  if (titleL.includes('tabla lafken')) {
    return [
      { id: 'tl-r1', title: 'Elige tu Roll', type: 'single', required: true, options: HOUSE_ROLL_CHOICES },
      { id: 'tl-w1', title: 'Cobertura Roll', type: 'single', required: true, options: ROLL_WRAP_GROUP.options.map((o) => ({ ...o, priceDelta: 0 })) },
      SIN_NORI_GROUP,
    ];
  }

  if (titleL.includes('papitas mechadas')) {
    return [
      {
        id: 'pm-prot',
        title: 'Elige Proteína',
        type: 'single',
        required: true,
        options: [
          { id: 'ave', label: 'Ave', priceDelta: 0 },
          { id: 'lomito', label: 'Lomito', priceDelta: 0 },
          { id: 'mechada', label: 'Mechada', priceDelta: 0 },
          { id: 'churrasco', label: 'Churrasco de Vacuno', priceDelta: 0 },
        ],
      },
      {
        id: 'pm-mayo',
        title: 'Elige tu Mayo',
        type: 'single',
        required: true,
        options: [
          { id: 'merken', label: 'Mayo Merkén', priceDelta: 0 },
          { id: 'normal', label: 'Mayo Normal', priceDelta: 0 },
        ],
      },
      PAPITAS_EXTRAS_GROUP,
    ];
  }

  if (titleL.includes('papitas veggies')) {
    return [
      {
        id: 'pv-mayo',
        title: 'Elige tu Mayo',
        type: 'single',
        required: true,
        options: [
          { id: 'merken', label: 'Mayo Merkén', priceDelta: 0 },
          { id: 'normal', label: 'Mayo Normal', priceDelta: 0 },
        ],
      },
      PAPITAS_EXTRAS_GROUP,
    ];
  }

  if (titleL.includes('alitas de pollo')) {
    return [
      {
        id: 'alitas-salsa',
        title: 'Escoge tu Salsa',
        type: 'single',
        required: true,
        options: [
          { id: 'bbq', label: 'Salsa BBQ', priceDelta: 0 },
          { id: 'merken', label: 'Mayo Merkén', priceDelta: 0 },
        ],
      },
      {
        id: 'alitas-extra',
        title: 'Extra Salsa',
        type: 'multiple',
        required: false,
        options: [{ id: 'extra-bbq', label: 'Porción extra salsa BBQ', priceDelta: 1000 }],
      },
    ];
  }

  // 6. Promociones & Promos Semanales
  if (titleL.includes('promo handroll')) {
    return [
      {
        id: 'ph-hr',
        title: 'Elige tu Handroll',
        type: 'single',
        required: true,
        options: [
          { id: 'pollo-palta', label: 'Pollo, Queso y Palta', priceDelta: 0 },
          { id: 'pollo-cebollin', label: 'Pollo, Queso y Cebollín', priceDelta: 0 },
          { id: 'veggie', label: 'Vegetariano', priceDelta: 0 },
        ],
      },
      {
        id: 'ph-beb',
        title: 'Elige tu Bebestible',
        type: 'single',
        required: true,
        options: [
          { id: 'bebida', label: 'Bebida Express', priceDelta: 0 },
          { id: 'te', label: 'Té', priceDelta: 0 },
          { id: 'cafe', label: 'Café', priceDelta: 0 },
        ],
      },
      SIN_NORI_GROUP,
    ];
  }

  if (titleL.includes('promo completo')) {
    const isItaliano = item.description.toLowerCase().includes('italiano');
    return [
      {
        id: 'pc-tipo',
        title: 'Elige tu Llanquihue',
        type: 'single',
        required: true,
        options: isItaliano
          ? [
              { id: 'italiano', label: 'Italiano', priceDelta: 0 },
              { id: 'chacarero', label: 'Chacarero', priceDelta: 0 },
            ]
          : [
              { id: 'aleman', label: 'Alemán', priceDelta: 0 },
              { id: 'luco', label: 'Luco', priceDelta: 0 },
            ],
      },
      {
        id: 'pc-beb',
        title: 'Elige tu Bebestible',
        type: 'single',
        required: true,
        options: [
          { id: 'bebida', label: 'Bebida Express', priceDelta: 0 },
          { id: 'te', label: 'Té', priceDelta: 0 },
          { id: 'cafe', label: 'Café', priceDelta: 0 },
        ],
      },
      COMPLETO_EXTRAS_GROUP,
    ];
  }

  if (titleL.includes('promo sushi bowl')) {
    return [
      {
        id: 'psb-bowl',
        title: 'Elige tu Bowl',
        type: 'single',
        required: true,
        options: [
          { id: 'pollo', label: 'Sushi Bowl Pollo', priceDelta: 0 },
          { id: 'kanikama', label: 'Sushi Bowl Kanikama', priceDelta: 0 },
          { id: 'veggie', label: 'Sushi Bowl Vegetariano', priceDelta: 0 },
        ],
      },
      {
        id: 'psb-beb',
        title: 'Elige tu Bebestible',
        type: 'single',
        required: true,
        options: [
          { id: 'bebida', label: 'Bebida Express', priceDelta: 0 },
          { id: 'te', label: 'Tecito', priceDelta: 0 },
          { id: 'cafe', label: 'Café', priceDelta: 0 },
        ],
      },
      {
        id: 'psb-salsa',
        title: 'Elige tu Salsa',
        type: 'single',
        required: true,
        options: [
          { id: 'soya', label: 'Soya', priceDelta: 0 },
          { id: 'agridulce', label: 'Agridulce', priceDelta: 0 },
          { id: 'mayo-verde', label: 'Mayo Verde', priceDelta: 0 },
        ],
      },
      {
        id: 'psb-extras',
        title: 'Agregado Extra Bowl',
        type: 'multiple',
        required: false,
        options: [
          { id: 'extra-pollo', label: 'Más extra Pollo', priceDelta: 1500 },
          { id: 'extra-palta', label: 'Más extra Palta', priceDelta: 1500 },
          { id: 'extra-kanikama', label: 'Más extra Kanikama', priceDelta: 1500 },
          { id: 'extra-camaron', label: 'Más extra Camarón Apanado', priceDelta: 2500 },
          { id: 'extra-salmon', label: 'Más extra Salmón', priceDelta: 2500 },
          { id: 'extra-pepinillos', label: 'Más extra Pepinillos', priceDelta: 1000 },
          { id: 'extra-aceitunas', label: 'Más extra Aceitunas Negras', priceDelta: 1000 },
          { id: 'extra-palmitos', label: 'Más extra Palmitos', priceDelta: 1000 },
          { id: 'extra-seitan', label: 'Más extra Seitán', priceDelta: 1500 },
        ],
      },
    ];
  }

  if (titleL.includes('promo lunes')) {
    return [
      {
        id: 'pl-sb',
        title: 'Elige tu Sushiburger',
        type: 'single',
        required: true,
        options: [
          { id: 'sb-pollo', label: 'Sushiburger Pollo, Palta y Queso', priceDelta: 0 },
          { id: 'sb-mechada', label: 'Sushiburger Pollo y Carne Mechada', priceDelta: 600 },
          { id: 'sb-camaron', label: 'Sushiburger Pollo y Camarón', priceDelta: 600 },
          { id: 'sb-seytan', label: 'Sushiburger Seitán Champiñón', priceDelta: 600 },
          { id: 'sb-salmon', label: 'Sushiburger Salmón y Camarón', priceDelta: 1600 },
        ],
      },
      {
        id: 'pl-beb',
        title: 'Elige tu Bebestible',
        type: 'single',
        required: true,
        options: [
          { id: 'bebida', label: 'Bebida Express', priceDelta: 0 },
          { id: 'te', label: 'Tecito', priceDelta: 0 },
          { id: 'cafe', label: 'Café', priceDelta: 0 },
        ],
      },
      {
        id: 'pl-cebollin',
        title: 'Preferencias',
        type: 'multiple',
        required: false,
        options: [{ id: 'sin-cebollin', label: 'Sin Cebollín', priceDelta: 0 }],
      },
    ];
  }

  if (titleL.includes('promo martes 2')) {
    return [
      {
        id: 'pm2-sn',
        title: 'Opción Sin Nori',
        type: 'multiple',
        required: false,
        options: [
          { id: 'sn1', label: 'Sin Nori Handroll 1', priceDelta: 500 },
          { id: 'sn2', label: 'Sin Nori Handroll 2', priceDelta: 500 },
        ],
      },
    ];
  }

  if (titleL.includes('promo martes 3')) {
    return [
      {
        id: 'pm3-sn',
        title: 'Opción Sin Nori',
        type: 'multiple',
        required: false,
        options: [
          { id: 'sn1', label: 'Sin Nori Handroll 1', priceDelta: 500 },
          { id: 'sn2', label: 'Sin Nori Handroll 2', priceDelta: 500 },
          { id: 'sn3', label: 'Sin Nori Handroll 3', priceDelta: 500 },
        ],
      },
    ];
  }

  if (titleL.includes('promo miércoles') || titleL.includes('promo miercoles')) {
    return [
      {
        id: 'pmi-salsa',
        title: 'Elige tu Salsa',
        type: 'single',
        required: true,
        options: [
          { id: 'merken', label: 'Mayo Merkén', priceDelta: 0 },
          { id: 'bbq', label: 'Salsa BBQ', priceDelta: 0 },
        ],
      },
      {
        id: 'pmi-extra',
        title: 'Extra Salsa',
        type: 'multiple',
        required: false,
        options: [{ id: 'extra-bbq', label: 'Porción extra salsa BBQ', priceDelta: 1000 }],
      },
    ];
  }

  // 7. Schop & Promos de Schop
  if (item.catId === 'section-schop') {
    return [SCHOP_MICHELADA_GROUP];
  }

  if (titleL.includes('promo viernes') || titleL.includes('2x')) {
    return [
      { ...SCHOP_MICHELADA_GROUP, id: 'm1', title: 'Schop 1 — Michelada / Chelada (Opcional)' },
      { ...SCHOP_MICHELADA_GROUP, id: 'm2', title: 'Schop 2 — Michelada / Chelada (Opcional)' },
    ];
  }

  // 8. Aperitivos, Destilados & Beverages with variants
  if (titleL === 'bajativo') {
    return [
      {
        id: 'bajativo-tipo',
        title: 'Elige tu Bajativo',
        type: 'single',
        required: true,
        options: [
          { id: 'menta', label: 'Menta', priceDelta: 0 },
          { id: 'manzanilla', label: 'Manzanilla', priceDelta: 0 },
          { id: 'amaretto', label: 'Amaretto', priceDelta: 0 },
        ],
      },
    ];
  }

  if (titleL === 'gin tonic') {
    return [
      {
        id: 'gin-marca',
        title: 'Elige tu Gin (+ lata tónica)',
        type: 'single',
        required: true,
        options: [
          { id: 'bombay', label: 'Bombay Sapphire', priceDelta: 0 },
          { id: 'carpintero', label: 'Carpintero Negro', priceDelta: 0 },
        ],
      },
    ];
  }

  if (titleL === 'whiscola') {
    return [
      {
        id: 'whisky-marca',
        title: 'Elige tu Whisky (+ bebida express)',
        type: 'single',
        required: true,
        options: [
          { id: 'johnnie-rojo', label: 'Johnnie Walker Rojo', priceDelta: 0 },
          { id: 'ballantines', label: "Ballantine's", priceDelta: 0 },
        ],
      },
    ];
  }

  if (titleL.includes('jugos de fruta natural')) {
    return [
      {
        id: 'jugo-sabor',
        title: 'Elige tu Sabor',
        type: 'single',
        required: true,
        options: [
          { id: 'frutilla', label: 'Frutilla', priceDelta: 0 },
          { id: 'frambuesa', label: 'Frambuesa', priceDelta: 0 },
          { id: 'durazno', label: 'Durazno', priceDelta: 0 },
          { id: 'melon', label: 'Melón', priceDelta: 0 },
          { id: 'mango', label: 'Mango', priceDelta: 0 },
          { id: 'pina', label: 'Piña', priceDelta: 0 },
          { id: 'berries', label: 'Mix de Berries', priceDelta: 0 },
          { id: 'arandanos', label: 'Arándanos', priceDelta: 0 },
        ],
      },
    ];
  }

  if (titleL.includes('dolce gusto')) {
    return [
      {
        id: 'dolce-sabor',
        title: 'Sabores Dolce Gusto',
        type: 'single',
        required: true,
        options: [
          { id: 'espresso', label: 'Espresso Intenso', priceDelta: 0 },
          { id: 'americano', label: 'Americano', priceDelta: 0 },
          { id: 'cappuccino', label: 'Cappuccino', priceDelta: 0 },
          { id: 'latte', label: 'Latte Macchiato', priceDelta: 0 },
          { id: 'mocha', label: 'Mocha', priceDelta: 0 },
          { id: 'aulait', label: 'Au Lait', priceDelta: 0 },
        ],
      },
      {
        id: 'endulzante',
        title: 'Endulzante',
        type: 'single',
        required: true,
        options: [
          { id: 'azucar', label: 'Azúcar', priceDelta: 0 },
          { id: 'endulzante', label: 'Endulzante', priceDelta: 0 },
        ],
      },
    ];
  }

  if (titleL === 'tecito') {
    return [
      {
        id: 'te-endulzante',
        title: 'Endulzante',
        type: 'single',
        required: true,
        options: [
          { id: 'azucar', label: 'Azúcar', priceDelta: 0 },
          { id: 'endulzante', label: 'Endulzante', priceDelta: 0 },
        ],
      },
    ];
  }

  return [];
}

export function getDisplayPriceInfo(item: MenuItem): {
  startingPrice: number;
  label: string;
  isRange: boolean;
} {
  if (item.basePrice > 0) {
    return {
      startingPrice: item.basePrice,
      label: formatCLP(item.basePrice),
      isRange: false,
    };
  }

  const groups = getModifierGroupsForItem(item);
  const firstRequired = groups.find((g) => g.required && g.options.length > 0);
  if (firstRequired) {
    const prices = firstRequired.options.map((o) => o.priceDelta).filter((p) => p > 0);
    if (prices.length > 0) {
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      return {
        startingPrice: minPrice,
        label: minPrice === maxPrice ? formatCLP(minPrice) : `Desde ${formatCLP(minPrice)}`,
        isRange: minPrice !== maxPrice,
      };
    }
  }

  return {
    startingPrice: 0,
    label: 'Según selección',
    isRange: true,
  };
}

export function hasRequiredUserChoice(item: MenuItem): boolean {
  const groups = getModifierGroupsForItem(item);
  if (item.basePrice === 0) return true;
  if (item.catId === 'section-arma-tu-roll') return true;
  if (item.title.toLowerCase().includes('arma tu')) return true;
  if (item.title.toLowerCase().includes('torta de sushi')) return true;
  if (item.catId === 'section-sushi-bowls') return true;
  if (item.catId === 'section-promociones' || item.catId === 'section-promos-semanales') {
    return groups.some((g) => g.required);
  }
  return groups.some((g) => g.required && g.options.length > 1 && g.id.startsWith('arma-'));
}
