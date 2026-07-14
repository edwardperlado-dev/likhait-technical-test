/**
 * Year filter dropdown
 */

import { SelectBox } from "../vibes";

interface YearNavigationProps {
  currentYear: number;
  onYearChange: (year: number) => void;
  /** Years to list in the dropdown. Falls back to a currentYear ± window if omitted. */
  years?: number[];
}

const YEARS_BEFORE = 10;
const YEARS_AFTER = 2;

export function YearNavigation({
  currentYear,
  onYearChange,
  years,
}: YearNavigationProps) {
  const yearOptions =
    years && years.length > 0
      ? Array.from(new Set([...years, currentYear])).sort((a, b) => a - b)
      : Array.from(
          { length: YEARS_BEFORE + YEARS_AFTER + 1 },
          (_, i) => currentYear - YEARS_BEFORE + i,
        );

  return (
    <SelectBox
      label="Year"
      options={yearOptions.map((year) => ({ value: String(year), label: String(year) }))}
      includeBlankOption={false}
      value={String(currentYear)}
      onChange={(e) => onYearChange(Number(e.target.value))}
    />
  );
}

export default YearNavigation;
