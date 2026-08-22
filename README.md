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

## Struktur Komponen UI Library

### 1. Atomic UI Components (`src/components/ui/`)
- **Typography & Typeset (`Typography.tsx`):** Semantik Heading (`h1`-`h4`), Body (`lg`, `md`, `sm`), Caption, dan Code Block.
- **Button & Action (`Button.tsx`):** Varian `primary`, `secondary`, `outline`, `ghost`, `danger`, `terminal`, mendukung status *loading* dan ikon.
- **Animated Icons (`AnimatedIcon.tsx`):** Ikon dinamis berbasis `lucide-react` dengan animasi `pulse`, `spin`, `bounce`, dan `glow`.
- **Badge (`Badge.tsx`):** Penanda status (`default`, `secondary`, `outline`, `success`, `warning`, `error`, `neon`).
- **Avatar (`Avatar.tsx`):** Profil pengguna dengan *status indicator* (`online`, `offline`, `busy`, `away`) dan gambar/fallback teks.
- **Input Field (`Input.tsx`):** Input teks terstruktur dengan penanganan *label*, *helper text*, *error state*, serta ikon kiri/kanan.
- **Checkbox (`Checkbox.tsx`):** Elemen centang custom yang terakses via keyboard.
- **Switch (`Switch.tsx`):** Elemen sakelar *toggle* interaktif.
- **Select (`Select.tsx`):** Menu pilihan *dropdown* native dengan gaya kustom.
- **Card System (`Card.tsx`):** Kontainer modular (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) dengan varian `glass`, `neon`, dan `swiss`.
- **Accordion (`Accordion.tsx`):** Komponen ekspansi konten bersarang.
- **Dialog / Modal (`Dialog.tsx`):** Modal dialog terakses dengan *backdrop blur* dan penanganan *Escape key*.
- **Tooltip (`Tooltip.tsx`):** Petunjuk melayang interaktif di 4 arah (*top*, *bottom*, *left*, *right*).
- **Dropdown Menu (`Dropdown.tsx`):** Menu popover melayang untuk tindakan cepat.
- **Alert (`Alert.tsx`):** Komponen pemberitahuan sistem (`info`, `success`, `warning`, `error`).
- **Progress Bar (`Progress.tsx`):** Indikator batang kemajuan dengan opsi teks persentase dan efek *neon*.
- **Tabs (`Tabs.tsx`):** Navigasi tab dengan varian `underline`, `pills`, dan `segmented`.
- **Table (`Table.tsx`):** Tabel data berdensitas tinggi (`TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`).
- **Motion Effect (`MotionEffect.tsx`):** Wrapper animasi mikro dan makro terintegrasi `framer-motion` (`fade`, `slideUp`, `scale`, `hoverScale`).

---

### 2. Compound Components & Visualizations (`src/components/compound/` & `src/components/charts/`)
- **AreaChart, BarChart, LineChart, PieChart:** Wrapper grafik teresponsif terintegrasi Recharts yang mengikuti token warna tema secara langsung.
- **AdvancedDataTable (`AdvancedDataTable.tsx`):** Tabel data interaktif lengkap dengan pencarian real-time dan paginasi otomatis.
- **CommandKbar (`CommandKbar.tsx`):** Palette perintah melayang (*Command Palette*) yang dipicu tombol `Ctrl + K` / `Cmd + K`.
- **StatsCard (`StatsCard.tsx`):** Kartu metrik ringkasan dengan indikator perubahan tren persentase positif/negatif.
- **FilterBar (`FilterBar.tsx`):** Baris penyaring data gabungan antara pencarian teks dan dropdown penyaring.

---

### 3. Enterprise Domain Blocks (`src/components/domains/`)
- **SaaS Dashboard (`SaaSBlock.tsx`):** Pusat metrik ARR/MRR, churn rate, dan tren pertumbuhan pelanggan.
- **CRM Pipeline (`CRMBlock.tsx`):** Manajemen prospek penjualan, pipeline deal, dan kontak.
- **Billing Studio (`BillingBlock.tsx`):** Pengelolaan faktur, status pembayaran, dan penagihan berulang.
- **NMS / NOC Monitor (`NMSBlock.tsx`):** Pemantauan node ISP, bandwidth FTTH OLT, suhu CPU, dan anomali rute BGP.
- **GIS Spatial Analytics (`GISBlock.tsx`):** Visualisasi peta geospasial jaringan serat optik dan titik POP.
- **ERP & HRM Suite (`ERPBlock.tsx`):** Pengelolaan data karyawan, rekapitulasi kehadiran, dan payroll.
- **Inventory Logistics (`InventoryBlock.tsx`):** Pelacakan stok gudang, SKU, dan pemicu reorder otomatis.
- **Omni-Channel Inbox (`OmniChannelBlock.tsx`):** Hub komunikasi terpadu (WhatsApp API, Live Chat, Email).
- **Cloud Files Repository (`CloudFilesBlock.tsx`):** Manajer berkas awan, versi dokumen, dan sinkronisasi aset.
- **CMS Content Studio (`CMSBlock.tsx`):** Studio pembuat konten headless page dan lokalisasi konten.

---

## Matriks Kategori Komponen Library

Berikut adalah pemetaan status komponen yang **Sudah Dibuat (Created)**, **Must-Have (Wajib Ada)**, dan **Nice-to-Have (Nilai Tambah)** untuk pengembangan project-project enterprise:

| Nama Komponen / Block | Kategori | Status | Peruntukan Domain Utama |
| :--- | :--- | :--- | :--- |
| **Typography & Typeset** | Atomic | Created (Must-Have) | Semua Project Enterprise |
| **Button & Animated Icons** | Atomic | Created (Must-Have) | Semua Project Enterprise |
| **Input, Checkbox, Switch, Select** | Atomic | Created (Must-Have) | Form & Input Data |
| **Card System & Accordion** | Atomic | Created (Must-Have) | Dashboard & Kontainer |
| **Dialog, Tooltip, Dropdown** | Atomic | Created (Must-Have) | Interaksi Popover & Modal |
| **Alert, Progress, Badge, Avatar** | Atomic | Created (Must-Have) | Feedback & Status Profil |
| **Tabs & Table System** | Atomic | Created (Must-Have) | Struktur Data & Navigasi |
| **AreaChart, BarChart, LineChart, PieChart** | Visualisasi | Created (Must-Have) | SaaS, Billing, NMS, ERP |
| **AdvancedDataTable & FilterBar** | Compound | Created (Must-Have) | CRM, Billing, Inventory, ERP |
| **CommandKbar (Ctrl+K)** | Compound | Created (Nice-to-Have)| SaaS, NMS, Cloud Files |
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
| **Calendar & Date Picker Range** | Atomic | Must-Have Roadmap | ERP, Billing, Booking System |
| **Kanban Drag-and-Drop Board** | Compound | Must-Have Roadmap | CRM, Task Management |
| **3D Topology Fiber Map Viewer** | Domain | Nice-to-Have Roadmap | Advanced GIS & Subsea NMS |
| **Rich Text Editor (WYSIWYG)** | Compound | Nice-to-Have Roadmap | CMS & Omni-Channel Email |

---

## Panduan Instalasi & Penggunaan Lokal

### 1. Prasyarat System
- **Node.js:** v22.x atau lebih baru
- **Package Manager:** `npm`, `pnpm`, atau `bun`

### 2. Cara Mengimpor Komponen ke Project Anda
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
