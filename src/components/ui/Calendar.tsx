import React, { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

export interface CalendarProps {
  selectedDate?: Date;
  onDateChange?: (date: Date) => void;
  className?: string;
}

export const Calendar: React.FC<CalendarProps> = ({
  selectedDate,
  onDateChange,
  className,
}) => {
  const [currentMonth, setCurrentMonth] = useState<Date>(selectedDate || new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const totalDays = daysInMonth(year, month);
  const startDay = firstDayOfMonth(year, month);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const handleSelectDay = (day: number) => {
    const newDate = new Date(year, month, day);
    if (onDateChange) onDateChange(newDate);
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  return (
    <div className={clsx('plt-calendar p-4 bg-[var(--plt-card)] border border-[var(--plt-border)] rounded-[var(--plt-radius)] w-full max-w-xs select-none', className)}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-bold text-sm text-[var(--plt-fg)]">
          {monthNames[month]} {year}
        </span>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={handlePrevMonth}>
            <ChevronLeft size={16} />
          </Button>
          <Button size="sm" variant="ghost" onClick={handleNextMonth}>
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 mb-2">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: totalDays }).map((_, i) => {
          const day = i + 1;
          const active = isSelected(day);
          return (
            <button
              key={day}
              type="button"
              onClick={() => handleSelectDay(day)}
              className={clsx(
                'h-8 w-8 text-xs font-medium rounded-[calc(var(--plt-radius)/2)] flex items-center justify-center transition-colors',
                active
                  ? 'bg-[var(--plt-primary)] text-[var(--plt-primary-fg)] font-bold'
                  : 'hover:bg-[var(--plt-muted)] text-[var(--plt-fg)]'
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
