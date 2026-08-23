import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Send, PhoneCall } from 'lucide-react';

export const OmniChannelBlock: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">Omni-Channel Inbox</h2>
          <p className="text-xs text-slate-500">Unified WhatsApp, Email & Live Chat communication</p>
        </div>
        <Badge variant="neon">Live Stream Active</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="none" className="p-3 flex flex-col gap-2">
          <h4 className="font-bold text-xs uppercase text-slate-400 px-2">Active Conversations</h4>
          <div className="p-2 rounded-[var(--plt-radius)] bg-[var(--plt-muted)] flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Avatar fallback="WA" status="online" size="sm" />
              <div>
                <p className="font-bold text-xs">Alex Rivera (WhatsApp)</p>
                <p className="text-[10px] text-slate-400 truncate max-w-[120px]">Bandwidth upgrade inquiry</p>
              </div>
            </div>
            <Badge size="sm" variant="neon">New</Badge>
          </div>
        </Card>

        <Card padding="md" className="md:col-span-2 flex flex-col justify-between h-72">
          <div className="flex items-center justify-between border-b border-[var(--plt-border)] pb-3">
            <div className="flex items-center gap-2">
              <Avatar fallback="AR" status="online" size="sm" />
              <div>
                <h4 className="font-bold text-sm text-[var(--plt-fg)]">Alex Rivera</h4>
                <p className="text-[10px] text-emerald-500 font-mono">WhatsApp Business API Connected</p>
              </div>
            </div>
            <Button size="sm" variant="outline" leftIcon={<PhoneCall size={14} />}>Call</Button>
          </div>

          <div className="flex flex-col gap-2 my-4 overflow-y-auto text-xs">
            <div className="p-2.5 rounded-[var(--plt-radius)] bg-[var(--plt-muted)] max-w-xs self-start">
              Hi, I would like to double my internet bandwidth to 1Gbps.
            </div>
            <div className="p-2.5 rounded-[var(--plt-radius)] bg-[var(--plt-primary)] text-[var(--plt-primary-fg)] max-w-xs self-end">
              Hello Alex! Sure thing, I can initiate the instant provision now.
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Input placeholder="Type your response..." />
            <Button size="sm" variant="primary" leftIcon={<Send size={14} />}>Send</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
