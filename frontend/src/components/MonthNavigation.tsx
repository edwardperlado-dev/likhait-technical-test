/**
 * Month filter dropdown
 */

import { SelectBox } from "../vibes";

interface MonthNavigationProps {
  currentMonth: number;
  currentYear: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTHS = [
  { label: "January", value: 1 },
  { label: "February", value: 2 },
  { label: "March", value: 3 },
  { label: "April", value: 4 },
  { label: "May", value: 5 },
  { label: "June", value: 6 },
  { label: "July", value: 7 },
  { label: "August", value: 8 },
  { label: "September", value: 9 },
  { label: "October", value: 10 },
  { label: "November", value: 11 },
  { label: "December", value: 12 },
];

const MONTH_OPTIONS = MONTHS.map((month) => ({
  value: String(month.value),
  label: month.label,
}));

export function MonthNavigation({
  currentMonth,
  currentYear,
  onMonthChange,
}: MonthNavigationProps) {
  return (
    <SelectBox
      label="Month"
      options={MONTH_OPTIONS}
      includeBlankOption={false}
      value={String(currentMonth)}
      onChange={(e) => onMonthChange(Number(e.target.value), currentYear)}
    />
  );
}
