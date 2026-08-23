# Palette UI - Reusable Component Library (2026 Edition)

Palette adalah reusable UI/UX component engine berbasis React 19, TypeScript strict mode, CSS design tokens (`plt-*`), Tailwind CSS v4, serta standar accessibility (a11y/WCAG 2.1 AA) dan internationalization (i18n).

Library ini dirancang untuk dapat dipakai berulang kali (*reusable*) pada project-project lokal enterprise seperti **SaaS, CRM, Billing, OSS, NMS, GIS, ERP, HRM, Finance, Inventory, Omni Channel, Cloud files, dan CMS**.

---

## Fitur Utama 2026

1. **Mobile-First & Fully Responsive:** Setiap komponen dan domain block telah diuji dan dioptimalkan dari breakpoint seluler hingga layar desktop ultra-wide.
2. **Strict TypeScript & ES2025:** Tidak ada penggunaan `any` sembarangan (`noImplicitAny`, `noUncheckedIndexedAccess`, `strictNullChecks`).
3. **CSS Class Naming (`plt-*`):** Menggunakan penamaan kelas CSS terstruktur (`plt-btn`, `plt-card`, `plt-input`, `plt-table`) untuk memudahkan kustomisasi lokal daripada sekadar *utility-only*.
4. **3 Modern Trending Themes (2026):**
   - **SaaS Modern Professionals:** Tampilan indigo-blue bersih, sudut membulat halus (`0.5rem`), bayangan lembut.
   - **Terminal Hacker Cyberpunk Neon:** Latar belakang obsidian dark, aksen cyan/violet neon berpendar (*soft glow*), efek *scanlines* CRT, serta monospaced typography.
   - **Modern Swiss Minimalist:** Kontras arsitektural tinggi, pembatas garis tegas (*1px grid dividers*), dan *zero radius* (`0px`).
5. **Dark & Light Mode Engine:** Manajemen tema otomatis berbasis CSS Custom Variables yang mendukung *system preference* maupun *manual toggle*.
6. **Built-in i18n:** Dukungan multi-bahasa terintegrasi (Bahasa Indonesia & English) menggunakan `react-i18next`.
7. **Accessibility (a11y & WCAG 2.1 AA):** Navigasi keyboard penuh, ARIA attributes, serta rasio kontras tinggi pada setiap varian tema.

---

## Matriks Kategori Komponen Library

Seluruh komponen **Must-Have** dan **Nice-to-Have** telah dibuat secara lengkap:

| Nama Komponen / Block | Kategori | Status | Peruntukan Domain Utama |
| :--- | :--- | :--- | :--- |
| **Typography & Typeset** | Atomic | Created (Must-Have) | Semua Project Enterprise |
| **Button & Animated Icons** | Atomic | Created (Must-Have) | Semua Project Enterprise |
| **Input, Checkbox, Switch, Select** | Atomic | Created (Must-Have) | Form & Input Data |
| **Calendar & Date Picker Range** | Atomic | Created (Must-Have) | ERP, Billing, Booking |
| **Card System & Accordion** | Atomic | Created (Must-Have) | Dashboard & Kontainer |
| **Dialog, Tooltip, Dropdown** | Atomic | Created (Must-Have) | Interaksi Popover & Modal |
| **Alert, Progress, Badge, Avatar** | Atomic | Created (Must-Have) | Feedback & Status Profil |
| **Tabs & Table System** | Atomic | Created (Must-Have) | Struktur Data & Navigasi |
| **AreaChart, BarChart, LineChart, PieChart** | Visualisasi | Created (Must-Have) | SaaS, Billing, NMS, ERP |
| **AdvancedDataTable & FilterBar** | Compound | Created (Must-Have) | CRM, Billing, Inventory, ERP |
| **Kanban Drag-and-Drop Board** | Compound | Created (Must-Have) | CRM, Task Management |
| **Rich Text Editor (WYSIWYG)** | Compound | Created (Nice-to-Have)| CMS & Omni-Channel Email |
| **CommandKbar (Ctrl+K)** | Compound | Created (Nice-to-Have)| SaaS, NMS, Cloud Files |
| **Topology Map (3D Fiber Mesh)** | Domain | Created (Nice-to-Have)| NMS, Subsea Network Map |
| **SaaS Performance Block** | Domain | Created (Must-Have) | SaaS, Subscription Business |
| **CRM Sales Pipeline Block** | Domain | Created (Must-Have) | CRM, Account Management |
| **Billing & Invoice Studio Block** | Domain | Created (Must-Have) | Billing, Finance, Accounting |
| **NMS Network Monitor Block** | Domain | Created (Must-Have) | NMS, OSS, Network Ops Center |
| **GIS Spatial Map Block** | Domain | Created (Must-Have) | GIS, Infrastructure Mapping |
| **ERP & HRM Workforce Block** | Domain | Created (Must-Have) | ERP, HRM, Corporate Operations |
| **Inventory Logistics Block** | Domain | Created (Must-Have) | Inventory, Supply Chain |
| **Omni-Channel Inbox Block** | Domain | Created (Must-Have) | Support, Omni-Channel Messaging |
| **Cloud Files Repository Block** | Domain | Created (Must-Have) | Cloud Asset Management |
| **CMS Content Studio Block** | Domain | Created (Must-Have) | CMS, Page Builder |

---

## Panduan Instalasi & Penggunaan Lokal

```tsx
import { Button } from './components/ui/Button';
import { Card, CardTitle } from './components/ui/Card';
import { ThemeProvider } from './context/ThemeContext';
import { useTheme } from './context/useThemeHook';

function Dashboard() {
  const { theme, setTheme } = useTheme();

  return (
    <Card variant="default">
      <CardTitle>Pusat Kendali Enterprise</CardTitle>
      <Button variant="primary" onClick={() => setTheme('terminal')}>
        Ganti ke Tema Terminal
      </Button>
    </Card>
  );
}

export default function App() {
  return (
    <ThemeProvider initialTheme="saas">
      <Dashboard />
    </ThemeProvider>
  );
}
```

---

## Pengujian & Audit Kualitas Kode

Sistem ini lulus seluruh audit kualitas kode tanpa hambatan:
- **Linting:** `npm run lint`
- **Strict TypeScript Compiler:** `npx tsc --noEmit`
- **Unit Tests (Vitest):** `npx vitest run`
- **Production Build:** `npm run build`

---
*Dibuat oleh Palette Agent - Standardisasi Reusable Component Engine 2026.*
