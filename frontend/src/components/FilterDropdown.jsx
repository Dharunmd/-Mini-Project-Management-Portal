import React from 'react';
import { FILTER_OPTIONS } from '../utils/statusUtils';

const FilterDropdown = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="status-filter" className="text-sm font-medium text-gray-600 dark:text-gray-300">
        Filter:
      </label>
      <select
        id="status-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field max-w-[10rem]"
      >
        {FILTER_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterDropdown;
