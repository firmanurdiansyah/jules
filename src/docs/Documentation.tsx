import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Typography } from '../components/ui/Typography';
import { Layers, ShieldCheck, Sparkles, Code2, Globe, CheckCircle2 } from 'lucide-react';

export const Documentation: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto py-6">
      <div className="flex flex-col gap-2 border-b border-[var(--plt-border)] pb-6">
        <div className="flex items-center gap-2">
          <Badge variant="neon">System Spec 2026</Badge>
          <Badge variant="outline">v1.1.0 Enterprise</Badge>
        </div>
        <Typography variant="h1" className="text-[var(--plt-fg)] font-black">
          Palette Component Library Documentation
        </Typography>
        <Typography variant="body-lg" className="text-slate-500 dark:text-slate-400">
          A high-performance, mobile-first reusable UI framework built with React 19, TypeScript strict mode, CSS custom tokens, Tailwind CSS, accessibility standards (a11y/WCAG 2.1 AA), and multi-theme engine support.
        </Typography>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card padding="md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="text-[var(--plt-primary)]" size={20} />
              CSS Class Naming Strategy (`plt-*`)
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Unlike utility-only configurations, Palette utilizes predictable <code className="text-pink-500 font-mono">plt-*</code> class names mapped directly to semantic CSS design tokens (e.g., <code className="font-mono">--plt-primary</code>, <code className="font-mono">--plt-bg</code>, <code className="font-mono">--plt-radius</code>). This enables easy local project adoption and atomic layout styling.
          </CardContent>
        </Card>

        <Card padding="md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="text-[var(--plt-primary)]" size={20} />
              Three Core 2026 Themes
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <ul className="list-disc pl-4 space-y-1">
              <li><strong>SaaS Modern Professionals:</strong> Soft borders, indigo palette, elegant typography for dashboards.</li>
              <li><strong>Terminal Hacker Cyberpunk:</strong> Obsidian dark theme, cyan/glow highlights, CRT scanline effects.</li>
              <li><strong>Modern Swiss Minimalist:</strong> High contrast, zero radius brutalist 1px grid layout.</li>
            </ul>
          </CardContent>
        </Card>

        <Card padding="md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Globe className="text-[var(--plt-primary)]" size={20} />
              i18n & Accessibility (a11y)
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Built-in multi-language translation support (English / Indonesian) using <code className="font-mono">react-i18next</code>. Complete keyboard navigation support, proper ARIA roles, focus outlines, and high-contrast color ratios ensuring WCAG 2.1 AA compliance.
          </CardContent>
        </Card>

        <Card padding="md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="text-[var(--plt-primary)]" size={20} />
              Strict ES2025 & TypeScript
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Strict compiler options enabled (<code className="font-mono">noImplicitAny</code>, <code className="font-mono">noUncheckedIndexedAccess</code>, <code className="font-mono">strictNullChecks</code>) preventing runtime type errors across complex domain integrations.
          </CardContent>
        </Card>
      </div>

      <Card padding="lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CheckCircle2 size={22} className="text-emerald-500" />
            Complete Reusable Component Matrix (Must-Have & Nice-to-Have)
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-xs">
          <p className="text-slate-500">
            Below is the comprehensive audit matrix of all reusable atomic, compound, chart, and domain components built into Palette UI:
          </p>
          <div className="overflow-x-auto border border-[var(--plt-border)] rounded-[var(--plt-radius)]">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[var(--plt-muted)] font-bold text-[var(--plt-fg)]">
                <tr>
                  <th className="p-2.5 border-b border-[var(--plt-border)]">Component / Block Name</th>
                  <th className="p-2.5 border-b border-[var(--plt-border)]">Category</th>
                  <th className="p-2.5 border-b border-[var(--plt-border)]">Design Designation</th>
                  <th className="p-2.5 border-b border-[var(--plt-border)]">Target Domain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--plt-border)] font-mono text-[11px]">
                <tr><td className="p-2 font-bold">Typography & Typeset</td><td>Atomic</td><td>Created (Must-Have)</td><td>All Enterprise Applications</td></tr>
                <tr><td className="p-2 font-bold">Button & Animated Icons</td><td>Atomic</td><td>Created (Must-Have)</td><td>All Enterprise Applications</td></tr>
                <tr><td className="p-2 font-bold">Input, Checkbox, Switch, Select</td><td>Atomic</td><td>Created (Must-Have)</td><td>Form & Input Data</td></tr>
                <tr><td className="p-2 font-bold">Calendar & DatePickerRange</td><td>Atomic</td><td>Created (Must-Have)</td><td>ERP, Billing, Booking Systems</td></tr>
                <tr><td className="p-2 font-bold">Card & Accordion System</td><td>Atomic</td><td>Created (Must-Have)</td><td>Dashboard Containers</td></tr>
                <tr><td className="p-2 font-bold">Dialog, Tooltip, Dropdown</td><td>Atomic</td><td>Created (Must-Have)</td><td>Popovers & Modals</td></tr>
                <tr><td className="p-2 font-bold">Alert, Progress, Badge, Avatar</td><td>Atomic</td><td>Created (Must-Have)</td><td>Status Feedback & Profiles</td></tr>
                <tr><td className="p-2 font-bold">Tabs & Table System</td><td>Atomic</td><td>Created (Must-Have)</td><td>Data Structure & Navigation</td></tr>
                <tr><td className="p-2 font-bold">AreaChart, BarChart, LineChart, PieChart</td><td>Charts</td><td>Created (Must-Have)</td><td>SaaS, Billing, NMS, ERP</td></tr>
                <tr><td className="p-2 font-bold">AdvancedDataTable & FilterBar</td><td>Compound</td><td>Created (Must-Have)</td><td>CRM, Billing, Inventory</td></tr>
                <tr><td className="p-2 font-bold">Kanban Task Board</td><td>Compound</td><td>Created (Must-Have)</td><td>CRM, Task & Pipeline Management</td></tr>
                <tr><td className="p-2 font-bold">Rich Text Editor (WYSIWYG)</td><td>Compound</td><td>Created (Nice-to-Have)</td><td>CMS Studio & OmniChannel Email</td></tr>
                <tr><td className="p-2 font-bold">CommandKbar (Ctrl+K)</td><td>Compound</td><td>Created (Nice-to-Have)</td><td>SaaS, NMS, Asset Manager</td></tr>
                <tr><td className="p-2 font-bold">Topology Map (3D Fiber Mesh)</td><td>Domain Block</td><td>Created (Nice-to-Have)</td><td>NMS, OSS & Subsea Topology</td></tr>
                <tr><td className="p-2 font-bold">SaaS Performance Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>SaaS & Subscriptions</td></tr>
                <tr><td className="p-2 font-bold">CRM Sales Pipeline Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>CRM & Deal Flow</td></tr>
                <tr><td className="p-2 font-bold">Billing & Invoice Studio Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>Billing, Finance & Invoicing</td></tr>
                <tr><td className="p-2 font-bold">NMS / NOC Network Monitor Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>NMS, OSS & Network Operations</td></tr>
                <tr><td className="p-2 font-bold">GIS Spatial Map Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>GIS Spatial Intelligence</td></tr>
                <tr><td className="p-2 font-bold">ERP & HRM Workforce Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>ERP, HRM & Corporate Operations</td></tr>
                <tr><td className="p-2 font-bold">Inventory Logistics Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>Warehouse & Supply Chain</td></tr>
                <tr><td className="p-2 font-bold">Omni-Channel Inbox Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>Support & Multi-Channel Inbox</td></tr>
                <tr><td className="p-2 font-bold">Cloud Files Repository Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>Cloud Asset Repository</td></tr>
                <tr><td className="p-2 font-bold">CMS Content Studio Block</td><td>Domain Block</td><td>Created (Must-Have)</td><td>CMS Studio & Page Builder</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card padding="lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Code2 size={22} className="text-[var(--plt-primary)]" />
            Quick Start & Usage Guide
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Typography variant="body-sm">Import components into your local project:</Typography>
          <pre className="p-4 rounded-[var(--plt-radius)] bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto border border-slate-800">
{`import { Button } from './components/ui/Button';
import { Card, CardTitle } from './components/ui/Card';
import { ThemeProvider } from './context/ThemeContext';
import { useTheme } from './context/useThemeHook';

export default function App() {
  return (
    <ThemeProvider initialTheme="saas">
      <Card variant="default">
        <CardTitle>Welcome to Palette UI</CardTitle>
        <Button variant="primary">Get Started</Button>
      </Card>
    </ThemeProvider>
  );
}`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
};
