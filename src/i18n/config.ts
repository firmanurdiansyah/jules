import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appTitle: 'Palette UI Component Library',
      tagline: 'Modern 2026 Reusable Component Engine for Enterprise React Apps',
      themes: {
        saas: 'SaaS Modern',
        terminal: 'Terminal Cyberpunk',
        swiss: 'Swiss Minimalist',
      },
      common: {
        search: 'Search components, blocks, icons...',
        copyCode: 'Copy Code',
        copied: 'Copied!',
        preview: 'Preview',
        documentation: 'Documentation',
        theme: 'Theme',
        language: 'Language',
        darkMode: 'Dark Mode',
        lightMode: 'Light Mode',
      },
      domains: {
        saas: 'SaaS Dashboard',
        crm: 'CRM Workspace',
        billing: 'Billing & Invoices',
        nms: 'NMS / Network Monitor',
        gis: 'GIS Spatial Analytics',
        erp: 'ERP & HRM Enterprise',
        inventory: 'Inventory Logistics',
        omnichannel: 'Omni-Channel Inbox',
        cloudfiles: 'Cloud Assets Manager',
        cms: 'CMS Content Studio',
      },
    },
  },
  id: {
    translation: {
      appTitle: 'Palette Library Komponen UI',
      tagline: 'Engine Komponen Reusable Modern 2026 untuk Aplikasi React Enterprise',
      themes: {
        saas: 'SaaS Modern',
        terminal: 'Terminal Cyberpunk',
        swiss: 'Swiss Minimalist',
      },
      common: {
        search: 'Cari komponen, blok, ikon...',
        copyCode: 'Salin Kode',
        copied: 'Tersalin!',
        preview: 'Pratinjau',
        documentation: 'Dokumentasi',
        theme: 'Tema',
        language: 'Bahasa',
        darkMode: 'Mode Gelap',
        lightMode: 'Mode Terang',
      },
      domains: {
        saas: 'SaaS Dashboard',
        crm: 'Manajemen CRM',
        billing: 'Tagihan & Faktur',
        nms: 'NMS / Pemantau Jaringan',
        gis: 'GIS Analisis Spasial',
        erp: 'ERP & SDM Perusahaan',
        inventory: 'Inventaris & Logistik',
        omnichannel: 'Hub Komunikasi Omni-Channel',
        cloudfiles: 'Manajer Berkas Awan',
        cms: 'Studio Konten CMS',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
