import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { FileEdit, Globe, Sparkles } from 'lucide-react';

export const CMSBlock: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">CMS Content Studio</h2>
          <p className="text-xs text-slate-500">Headless CMS page builder & localization studio</p>
        </div>
        <Button size="sm" variant="primary" leftIcon={<Sparkles size={16} />}>Publish to Edge CDN</Button>
      </div>

      <Card padding="md" className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[var(--plt-border)] pb-3">
          <div className="flex items-center gap-2">
            <FileEdit size={18} className="text-[var(--plt-primary)]" />
            <span className="font-bold text-sm text-[var(--plt-fg)]">Homepage Hero Banner 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success"><Globe size={10} className="mr-1" /> Published</Badge>
            <span className="text-xs text-slate-400 font-mono">EN / ID Ready</span>
          </div>
        </div>

        <div className="p-4 rounded-[var(--plt-radius)] bg-[var(--plt-muted)] font-mono text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <p>&lt;HeroTitle&gt;Next-Gen Enterprise Infrastructure&lt;/HeroTitle&gt;</p>
          <p>&lt;HeroSubtitle&gt;Empowering digital transformation across Southeast Asia.&lt;/HeroSubtitle&gt;</p>
        </div>
      </Card>
    </div>
  );
};
