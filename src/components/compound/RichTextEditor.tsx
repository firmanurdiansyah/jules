import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Bold, Italic, Code, List, Eye } from 'lucide-react';

export interface RichTextEditorProps {
  initialValue?: string;
  onChange?: (val: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialValue = 'Type content here...',
  onChange,
}) => {
  const [value, setValue] = useState(initialValue);
  const [isPreview, setIsPreview] = useState(false);

  const handleChange = (text: string) => {
    setValue(text);
    if (onChange) onChange(text);
  };

  return (
    <Card padding="none" className="flex flex-col w-full border border-[var(--plt-border)]">
      <div className="flex items-center justify-between p-2 bg-[var(--plt-muted)] border-b border-[var(--plt-border)]">
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Bold size={14} /></Button>
          <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Italic size={14} /></Button>
          <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Code size={14} /></Button>
          <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><List size={14} /></Button>
        </div>
        <Button
          size="sm"
          variant="outline"
          leftIcon={<Eye size={14} />}
          onClick={() => setIsPreview(!isPreview)}
        >
          {isPreview ? 'Edit' : 'Preview'}
        </Button>
      </div>

      {isPreview ? (
        <div className="p-4 text-xs font-mono min-h-[120px] bg-[var(--plt-card)] text-[var(--plt-fg)]">
          {value}
        </div>
      ) : (
        <textarea
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full p-4 text-xs font-mono min-h-[120px] bg-[var(--plt-card)] text-[var(--plt-fg)] focus:outline-none resize-y"
        />
      )}
    </Card>
  );
};
