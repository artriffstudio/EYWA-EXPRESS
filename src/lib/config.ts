// TODO-EMIR: Valider les coordonnées de contact et numéros WhatsApp officiels
export const CONFIG = {
  appName: "EYWA'XPRESS",
  defaultLocale: 'fr',
  locales: ['fr', 'ar', 'en'] as const,
  // Numéro WhatsApp officiel pour les alertes et commandes directes
  // TODO-EMIR: Remplacer par le numéro WhatsApp Business final de l'entreprise
  whatsappAdminNumber: process.env.WHATSAPP_ADMIN_NUMBER || '22245000000',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@eywaxpress.mr',
  supportEmail: 'contact@eywaxpress.mr',
  storageBucket: 'pieces-identite',
  signedUrlExpiresSeconds: 15 * 60, // 15 minutes
  maxFileSize: 5 * 1024 * 1024, // 5MB
  rateLimit: {
    requests: 3,
    windowMinutes: 10,
    windowSeconds: 600,
  }
};
