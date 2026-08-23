import React, { useState } from 'react';
import { Button } from './Button';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Dialog } from './Dialog';
import { Calendar } from './Calendar';

export interface DatePickerRangeProps {
  onRangeSelect?: (startDate: Date, endDate: Date) => void;
}

export const DatePickerRange: React.FC<DatePickerRangeProps> = ({ onRangeSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date(Date.now() + 86400000 * 7));

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const handleApply = () => {
    if (onRangeSelect) onRangeSelect(startDate, endDate);
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        leftIcon={<CalendarIcon size={14} />}
        onClick={() => setIsOpen(true)}
      >
        {formatDate(startDate)} → {formatDate(endDate)}
      </Button>

      <Dialog isOpen={isOpen} onClose={() => setIsOpen(false)} title="Select Date Range" maxWidth="lg">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center p-2">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400">Start Date</span>
            <Calendar selectedDate={startDate} onDateChange={setStartDate} />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400">End Date</span>
            <Calendar selectedDate={endDate} onDateChange={setEndDate} />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={handleApply}>Apply Range</Button>
        </div>
      </Dialog>
    </>
  );
};
