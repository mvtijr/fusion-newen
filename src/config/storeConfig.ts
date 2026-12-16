export const STORE_CONFIG = {
  storeName: 'Fusión Newen',
  tagline: 'Sushi Nikkei · Sanguchería · Bar',
  city: 'Cañete, Región del Biobío',
  regionLabel: 'Cañete, Biobío, Chile',
  coordinates: {
    lat: -37.797621706336,
    lng: -73.39887860429,
  },
  googleMapsUrl:
    'https://www.google.com/maps?q=-37.797621706336,-73.398878604290',
  landlinePhone: '442866934',
  landlineDisplay: '44 286 6934',
  /**
   * Configura aquí el número de WhatsApp del local en formato internacional sin "+"
   * Ejemplo Chile: "56912345678".
   * Si se deja vacío (""), el sistema abre wa.me/?text=... para elegir contacto
   * o permite ingresar un número de prueba temporal en el carrito.
   */
  WHATSAPP_PHONE: '',
  instagramHandle: '@fusionnewen',
  instagramUrl: 'https://www.instagram.com/fusionnewen/',
  logoPath: '/images/brand/logo-fusion-newen.jpg',
  sushiBannerPath: '/images/banners/sushi-rolls-banner.jpg',
  hoursSummary: [
    { days: 'Lunes a Jueves', hours: 'Horario del local por confirmar' },
    { days: 'Viernes y Sábado', hours: 'Horario extendido · Promos y Barra' },
    { days: 'Domingos / Festivos', hours: 'Consultar disponibilidad por teléfono' },
  ],
  paymentMethods: ['Transferencia', 'Tarjeta Débito / Crédito', 'Efectivo', 'JUNAEB'],
};
