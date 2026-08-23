import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useTheme } from './context/useThemeHook';
import { useTranslation } from 'react-i18next';
import './i18n/config';
import './styles/globals.css';

import { ThemeMode } from './themes/types';
import { Typography } from './components/ui/Typography';
import { Button } from './components/ui/Button';
import { Badge } from './components/ui/Badge';
import { Avatar } from './components/ui/Avatar';
import { Input } from './components/ui/Input';
import { Checkbox } from './components/ui/Checkbox';
import { Switch } from './components/ui/Switch';
import { Select } from './components/ui/Select';
import { Card } from './components/ui/Card';
import { Accordion } from './components/ui/Accordion';
import { Alert } from './components/ui/Alert';
import { Progress } from './components/ui/Progress';
import { Tooltip } from './components/ui/Tooltip';
import { Dropdown } from './components/ui/Dropdown';
import { AnimatedIcon } from './components/ui/AnimatedIcon';
import { Calendar } from './components/ui/Calendar';
import { DatePickerRange } from './components/ui/DatePickerRange';

import { CommandKbar } from './components/compound/CommandKbar';
import { KanbanBoard } from './components/compound/KanbanBoard';
import { RichTextEditor } from './components/compound/RichTextEditor';

import { SaaSBlock } from './components/domains/SaaSBlock';
import { CRMBlock } from './components/domains/CRMBlock';
import { BillingBlock } from './components/domains/BillingBlock';
import { NMSBlock } from './components/domains/NMSBlock';
import { GISBlock } from './components/domains/GISBlock';
import { ERPBlock } from './components/domains/ERPBlock';
import { InventoryBlock } from './components/domains/InventoryBlock';
import { OmniChannelBlock } from './components/domains/OmniChannelBlock';
import { CloudFilesBlock } from './components/domains/CloudFilesBlock';
import { CMSBlock } from './components/domains/CMSBlock';
import { TopologyMap } from './components/domains/TopologyMap';

import { Documentation } from './docs/Documentation';

import {
  Palette,
  Moon,
  Sun,
  Globe,
  Layers,
  LayoutGrid,
  FileText,
  Check,
  Copy,
} from 'lucide-react';

function AppContent() {
  const { theme, setTheme, isDark, setColorScheme, activeThemeConfig } = useTheme();
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState<'components' | 'domains' | 'docs'>('domains');
  const [activeDomain, setActiveDomain] = useState<string>('saas');
  const [switchState, setSwitchState] = useState(true);
  const [copied, setCopied] = useState(false);

  const commandItems = [
    { id: '1', label: 'Switch to SaaS Theme', category: 'Theme', action: () => setTheme('saas') },
    { id: '2', label: 'Switch to Terminal Theme', category: 'Theme', action: () => setTheme('terminal') },
    { id: '3', label: 'Switch to Swiss Theme', category: 'Theme', action: () => setTheme('swiss') },
    { id: '4', label: 'Toggle Dark Mode', category: 'Appearance', action: () => setColorScheme(isDark ? 'light' : 'dark') },
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`npm install palette-ui-library`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`plt-body ${theme === 'terminal' ? 'plt-scanline' : ''} min-h-screen pb-12`}>
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[var(--plt-card)]/80 backdrop-blur-md border-b border-[var(--plt-border)] px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-[var(--plt-radius)] bg-[var(--plt-primary)] text-[var(--plt-primary-fg)]">
              <Palette size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base text-[var(--plt-fg)]">PALETTE UI</span>
                <Badge variant="neon" size="sm">2026 Ready</Badge>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                {activeThemeConfig.name}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CommandKbar items={commandItems} />

            {/* Theme Selector */}
            <Select
              className="w-36 text-xs h-8"
              value={theme}
              options={[
                { label: 'SaaS Theme', value: 'saas' },
                { label: 'Terminal Theme', value: 'terminal' },
                { label: 'Swiss Theme', value: 'swiss' },
              ]}
              onChange={(e) => setTheme(e.target.value as ThemeMode)}
            />

            {/* Language Selector */}
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Globe size={14} />}
              onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'id' : 'en')}
            >
              {i18n.language.toUpperCase()}
            </Button>

            {/* Dark Mode Toggle */}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setColorScheme(isDark ? 'light' : 'dark')}
            >
              {isDark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 pt-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[var(--plt-border)] pb-3 mb-6">
          <Button
            size="sm"
            variant={activeTab === 'domains' ? 'primary' : 'ghost'}
            leftIcon={<LayoutGrid size={16} />}
            onClick={() => setActiveTab('domains')}
          >
            Domain Blocks (10)
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'components' ? 'primary' : 'ghost'}
            leftIcon={<Layers size={16} />}
            onClick={() => setActiveTab('components')}
          >
            Component Library
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'docs' ? 'primary' : 'ghost'}
            leftIcon={<FileText size={16} />}
            onClick={() => setActiveTab('docs')}
          >
            Documentation
          </Button>
        </div>

        {/* DOMAINS TAB */}
        {activeTab === 'domains' && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {[
                { id: 'saas', label: t('domains.saas') },
                { id: 'crm', label: t('domains.crm') },
                { id: 'billing', label: t('domains.billing') },
                { id: 'nms', label: t('domains.nms') },
                { id: 'gis', label: t('domains.gis') },
                { id: 'erp', label: t('domains.erp') },
                { id: 'inventory', label: t('domains.inventory') },
                { id: 'omnichannel', label: t('domains.omnichannel') },
                { id: 'cloudfiles', label: t('domains.cloudfiles') },
                { id: 'cms', label: t('domains.cms') },
              ].map((d) => (
                <Button
                  key={d.id}
                  size="sm"
                  variant={activeDomain === d.id ? 'primary' : 'outline'}
                  onClick={() => setActiveDomain(d.id)}
                >
                  {d.label}
                </Button>
              ))}
            </div>

            <div className="p-1">
              {activeDomain === 'saas' && <SaaSBlock />}
              {activeDomain === 'crm' && <CRMBlock />}
              {activeDomain === 'billing' && <BillingBlock />}
              {activeDomain === 'nms' && (
                <div className="flex flex-col gap-6">
                  <NMSBlock />
                  <TopologyMap />
                </div>
              )}
              {activeDomain === 'gis' && <GISBlock />}
              {activeDomain === 'erp' && <ERPBlock />}
              {activeDomain === 'inventory' && <InventoryBlock />}
              {activeDomain === 'omnichannel' && <OmniChannelBlock />}
              {activeDomain === 'cloudfiles' && <CloudFilesBlock />}
              {activeDomain === 'cms' && <CMSBlock />}
            </div>
          </div>
        )}

        {/* COMPONENTS PLAYGROUND TAB */}
        {activeTab === 'components' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card padding="md">
              <Typography variant="h3" className="mb-4">Buttons & Animated Icons</Typography>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="terminal">Terminal</Button>
                <Button variant="danger">Danger</Button>
                <AnimatedIcon name="Zap" animation="pulse" size={24} />
                <AnimatedIcon name="Activity" animation="glow" size={24} />
              </div>
            </Card>

            <Card padding="md">
              <Typography variant="h3" className="mb-4">Calendar & Date Picker Range</Typography>
              <div className="flex flex-col gap-3 items-start">
                <DatePickerRange />
                <Calendar />
              </div>
            </Card>

            <Card padding="md" className="md:col-span-2">
              <Typography variant="h3" className="mb-4">Kanban Drag-and-Drop Task Board</Typography>
              <KanbanBoard />
            </Card>

            <Card padding="md" className="md:col-span-2">
              <Typography variant="h3" className="mb-4">Rich Text Editor (WYSIWYG Mode)</Typography>
              <RichTextEditor initialValue="Palette UI Rich Text Editor initialized..." />
            </Card>

            <Card padding="md">
              <Typography variant="h3" className="mb-4">Inputs & Form Controls</Typography>
              <div className="flex flex-col gap-3">
                <Input label="Username" placeholder="Enter username..." />
                <div className="flex items-center justify-between">
                  <Checkbox label="Accept Terms" defaultChecked />
                  <Switch label="Notifications" checked={switchState} onChange={setSwitchState} />
                </div>
              </div>
            </Card>

            <Card padding="md">
              <Typography variant="h3" className="mb-4">Badges & Avatars</Typography>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
                <Badge variant="neon">Neon 2026</Badge>
                <Avatar fallback="PL" status="online" size="md" />
                <Avatar fallback="UX" status="busy" size="md" />
              </div>
            </Card>

            <Card padding="md">
              <Typography variant="h3" className="mb-4">Alerts & Progress</Typography>
              <div className="flex flex-col gap-3">
                <Alert variant="info" title="System Notice">
                  Palette UI version 4.0 initialized.
                </Alert>
                <Progress value={72} label="Storage Capacity" showValue variant="neon" />
              </div>
            </Card>

            <Card padding="md">
              <Typography variant="h3" className="mb-4">Accordion & Overlays</Typography>
              <div className="flex flex-col gap-4">
                <Accordion
                  items={[
                    { id: '1', title: 'Component Architecture', content: 'Atomic, compound, blocks, and charts designed for high modularity.' },
                    { id: '2', title: 'Theme Token Injection', content: 'Custom variables defined dynamically at the root CSS layer.' },
                  ]}
                />
                <div className="flex items-center gap-3 pt-2">
                  <Tooltip content="Tooltip example popup">
                    <Button variant="outline" size="sm">Hover Tooltip</Button>
                  </Tooltip>
                  <Dropdown
                    trigger={<Button variant="primary" size="sm">Open Dropdown</Button>}
                    items={[
                      { id: 'a', label: 'Action Option A' },
                      { id: 'b', label: 'Action Option B' },
                    ]}
                  />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* DOCUMENTATION TAB */}
        {activeTab === 'docs' && <Documentation />}
      </main>

      {/* Floating Copy Action */}
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          variant="terminal"
          size="sm"
          leftIcon={copied ? <Check size={14} /> : <Copy size={14} />}
          onClick={handleCopyCode}
        >
          {copied ? 'Copied NPM Install!' : 'Copy Install Command'}
        </Button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider initialTheme="saas">
      <AppContent />
    </ThemeProvider>
  );
}
