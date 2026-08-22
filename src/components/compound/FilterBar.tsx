import React from 'react';
import { Input } from '../ui/Input';
import { Select, SelectOption } from '../ui/Select';
import { Button } from '../ui/Button';
import { Search, RotateCcw } from 'lucide-react';

export interface FilterOption {
  id: string;
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
}

export interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters?: FilterOption[];
  onReset?: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchValue,
  onSearchChange,
  filters = [],
  onReset,
}) => {
  return (
    <div className="plt-filter-bar flex flex-col md:flex-row items-center justify-between gap-3 p-3 bg-[var(--plt-card)] border border-[var(--plt-border)] rounded-[var(--plt-radius)]">
      <div className="w-full md:w-72">
        <Input
          placeholder="Filter items..."
          leftIcon={<Search size={16} />}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
        {filters.map((filter) => (
          <div key={filter.id} className="w-36">
            <Select
              options={filter.options}
              value={filter.value}
              onChange={(e) => filter.onChange(e.target.value)}
            />
          </div>
        ))}
        {onReset && (
          <Button size="sm" variant="outline" onClick={onReset} leftIcon={<RotateCcw size={14} />}>
            Reset
          </Button>
        )}
      </div>
    </div>
  );
};
