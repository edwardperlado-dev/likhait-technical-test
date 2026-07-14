/**
 * Displays the current month/year (e.g. "July 2026") with prev/next
 * arrows that step one month at a time, rolling over into the
 * adjacent year at Jan/Dec boundaries.
 */

import React from "react";
import { COLORS } from "../constants/colors";

interface PeriodNavigatorProps {
  currentMonth: number;
  currentYear: number;
  onChange: (month: number, year: number) => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function PeriodNavigator({
  currentMonth,
  currentYear,
  onChange,
}: PeriodNavigatorProps) {
  const handlePrevious = () => {
    if (currentMonth === 1) {
      onChange(12, currentYear - 1);
    } else {
      onChange(currentMonth - 1, currentYear);
    }
  };

  const handleNext = () => {
    if (currentMonth === 12) {
      onChange(1, currentYear + 1);
    } else {
      onChange(currentMonth + 1, currentYear);
    }
  };

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  };

  const arrowButtonStyle: React.CSSProperties = {
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "white",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    color: COLORS.secondary.s08,
    flexShrink: 0,
  };

  const labelStyle: React.CSSProperties = {
    fontWeight: 700,
    color: COLORS.secondary.s10,
    textAlign: "center",
  };

  return (
    <div style={rowStyle} className="period-navigator">
      <button
        type="button"
        style={arrowButtonStyle}
        className="period-nav-btn"
        onClick={handlePrevious}
        aria-label="Previous month"
      >
        ←
      </button>
      <span style={labelStyle} className="period-navigator-label">
        {MONTH_NAMES[currentMonth - 1]} {currentYear}
      </span>
      <button
        type="button"
        style={arrowButtonStyle}
        className="period-nav-btn"
        onClick={handleNext}
        aria-label="Next month"
      >
        →
      </button>
    </div>
  );
}
