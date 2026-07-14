/**
 * Month navigation component
 */

import React from "react";
import { COLORS } from "../constants/colors";
import { getUTCToday } from "../utils/expenseUtils";

interface MonthNavigationProps {
  currentMonth: number;
  currentYear: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTHS = [
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
];

export function MonthNavigation({
  currentMonth,
  currentYear,
  onMonthChange,
}: MonthNavigationProps) {
  const { year: currentRealYear, month: currentRealMonth } = getUTCToday();

  const isFutureMonth = (year: number, month: number) =>
    year > currentRealYear ||
    (year === currentRealYear && month > currentRealMonth);

  const isNextDisabled =
    currentYear > currentRealYear ||
    (currentYear === currentRealYear && currentMonth >= currentRealMonth);

  const handlePreviousMonth = () => {
    if (currentMonth === 1) {
      onMonthChange(12, currentYear - 1);
    } else {
      onMonthChange(currentMonth - 1, currentYear);
    }
  };

  const handleNextMonth = () => {
    if (isNextDisabled) return;
    if (currentMonth === 12) {
      onMonthChange(1, currentYear + 1);
    } else {
      onMonthChange(currentMonth + 1, currentYear);
    }
  };

  const wrapperStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "16px 0",
  };

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(12, 1fr)",
    gap: "12px",
    maxWidth: "900px",
    marginRight: "32px",
    flex: 1,
  };

  const navigationButtonStyle: React.CSSProperties = {
    padding: "12px 16px",
    fontSize: "16px",
    fontWeight: 500,
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
    background: COLORS.primary.p05,
    color: "white",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    minWidth: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const getMonthButtonStyle = (month: number): React.CSSProperties => {
    const disabled = isFutureMonth(currentYear, month);
    return {
      padding: "12px 20px",
      fontSize: "16px",
      fontWeight: 500,
      border: "none",
      borderRadius: "8px",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "all 0.2s",
      background: currentMonth === month ? COLORS.primary.p05 : "white",
      color: currentMonth === month ? "white" : COLORS.secondary.s08,
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
      opacity: disabled ? 0.4 : 1,
      pointerEvents: disabled ? "none" : "auto",
    };
  };

  return (
    <div style={wrapperStyle}>
      <button
        style={navigationButtonStyle}
        onClick={handlePreviousMonth}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.primary.p04;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = COLORS.primary.p05;
        }}
        title="Previous month"
      >
        ←
      </button>
      <div style={containerStyle}>
        {MONTHS.map((month) => (
          <button
            key={month.value}
            style={getMonthButtonStyle(month.value)}
            disabled={isFutureMonth(currentYear, month.value)}
            onClick={() => onMonthChange(month.value, currentYear)}
            onMouseEnter={(e) => {
              if (currentMonth !== month.value) {
                e.currentTarget.style.background = COLORS.secondary.s02;
              }
            }}
            onMouseLeave={(e) => {
              if (currentMonth !== month.value) {
                e.currentTarget.style.background = "white";
              }
            }}
          >
            {month.label}
          </button>
        ))}
      </div>
      <button
        style={{
          ...navigationButtonStyle,
          opacity: isNextDisabled ? 0.4 : 1,
          cursor: isNextDisabled ? "not-allowed" : "pointer",
          pointerEvents: isNextDisabled ? "none" : "auto",
        }}
        disabled={isNextDisabled}
        onClick={handleNextMonth}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.primary.p04;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = COLORS.primary.p05;
        }}
        title="Next month"
      >
        →
      </button>
    </div>
  );
}
