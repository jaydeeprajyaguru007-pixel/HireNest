import React from 'react';
import { Button } from './ui/button';
import { Check, SlidersHorizontal, X } from 'lucide-react';
import { EXPERIENCE_LEVELS, INDUSTRIES, JOB_TYPES, LOCATIONS } from '@/utils/jobOptions';

const filterGroups = [
  { key: "location", label: "Location", options: LOCATIONS },
  { key: "industry", label: "Industry / Role", options: INDUSTRIES },
  { key: "jobType", label: "Job Type", options: JOB_TYPES },
  { key: "experience", label: "Experience", options: EXPERIENCE_LEVELS },
];

export const FilterCards = ({ selectedFilters, onToggleFilter, onClearFilters }) => {
  const totalSelected = Object.values(selectedFilters).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
          <h2 className="font-bold text-slate-900">Filters</h2>
          {totalSelected > 0 && (
            <span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-semibold">
              {totalSelected}
            </span>
          )}
        </div>
        {totalSelected > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="h-7 px-2 text-xs text-rose-600 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
          >
            <X className="h-3.5 w-3.5 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div className="mt-4 space-y-5">
        {filterGroups.map((group) => {
          const activeValues = selectedFilters[group.key] || [];
          return (
            <div key={group.key}>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {group.label}
                </h3>
                {activeValues.length > 0 && (
                  <span className="text-[11px] font-medium text-indigo-600">
                    {activeValues.length} selected
                  </span>
                )}
              </div>
              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {group.options.map((item) => {
                  const checked = activeValues.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-pointer transition-colors ${
                        checked
                          ? 'bg-indigo-50 text-indigo-700 font-medium'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleFilter(group.key, item)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span className="text-sm leading-tight">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
