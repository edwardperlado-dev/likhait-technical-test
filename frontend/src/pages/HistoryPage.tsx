import React, { useState, useEffect, useRef } from "react";
import {
  getExpenses,
  createExpense,
  fetchExpenses as fetchAllExpenses,
} from "../services/api";
import { Expense, ExpenseFormData } from "../types";
import YearNavigation from "../components/YearNavigation";
import { MonthNavigation } from "../components/MonthNavigation";
import { PeriodNavigator } from "../components/PeriodNavigator";
import CategoryBreakdown from "../components/CategoryBreakdown";
import { CalendarExpenseTable } from "../components/CalendarExpenseTable";
import { ExpenseForm } from "../components/ExpenseForm";
import { Modal, Button, useToast } from "../vibes";
import { COLORS } from "../constants/colors";

const HistoryPage: React.FC = () => {
  const { showError, showSuccess } = useToast();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [availableYears, setAvailableYears] = useState<number[]>([]);

  const now = new Date();
  const currentRealYear = now.getFullYear();
  const currentRealMonth = now.getMonth() + 1;

  // Get year and month from URL params, default to current date if not provided
  const getInitialYearMonth = () => {
    const params = new URLSearchParams(window.location.search);
    const currentDate = new Date();
    const yearParam = params.get("year");
    const monthParam = params.get("month");

    return {
      year: yearParam ? parseInt(yearParam) : currentDate.getFullYear(),
      month: monthParam ? parseInt(monthParam) : currentDate.getMonth() + 1,
    };
  };

  const initial = getInitialYearMonth();
  const [selectedYear, setSelectedYear] = useState(initial.year);
  const [selectedMonth, setSelectedMonth] = useState(initial.month);

  // Update URL when year or month changes
  const updateURL = (year: number, month: number) => {
    const params = new URLSearchParams();
    params.set("year", year.toString());
    params.set("month", month.toString());
    const newURL = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, "", newURL);
  };

  // Initialize URL params if not present
  useEffect(() => {
    updateURL(selectedYear, selectedMonth);
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [selectedYear, selectedMonth]);

  // Derive the year dropdown's range from actual expense data, so users
  // aren't offered years with no records. Falls back silently to
  // YearNavigation's default window if this fails.
  useEffect(() => {
    fetchAvailableYears();
  }, []);

  const fetchAvailableYears = async () => {
    try {
      const all = await fetchAllExpenses();
      const years = all.map((expense) => new Date(expense.date).getFullYear());
      setAvailableYears(Array.from(new Set(years)).sort((a, b) => a - b));
    } catch (error) {
      console.error("Error fetching all expenses for year range:", error);
    }
  };

  // Guards against a stale response overwriting a newer one when the
  // selected period changes again before the previous fetch resolves.
  const latestRequestRef = useRef(0);

  const fetchExpenses = async () => {
    const requestId = ++latestRequestRef.current;
    try {
      setLoading(true);
      const data = await getExpenses(selectedYear, selectedMonth);
      if (requestId !== latestRequestRef.current) return;
      setExpenses(data);
    } catch (error) {
      if (requestId !== latestRequestRef.current) return;
      console.error("Error fetching expenses:", error);
      showError("Failed to load expenses. Please try again.");
    } finally {
      if (requestId === latestRequestRef.current) {
        setLoading(false);
      }
    }
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    updateURL(year, selectedMonth);
  };

  const handleMonthChange = (month: number) => {
    setSelectedMonth(month);
    updateURL(selectedYear, month);
  };

  const handlePeriodChange = (month: number, year: number) => {
    setSelectedMonth(month);
    setSelectedYear(year);
    updateURL(year, month);
  };

  const handleJumpToCurrentMonth = () => {
    setSelectedYear(currentRealYear);
    setSelectedMonth(currentRealMonth);
    updateURL(currentRealYear, currentRealMonth);
  };

  const isCurrentMonthSelected =
    selectedYear === currentRealYear && selectedMonth === currentRealMonth;

  const handleAddExpense = async (data: ExpenseFormData) => {
    try {
      await createExpense(data);
      setIsModalOpen(false);
      fetchExpenses();
      fetchAvailableYears();
      showSuccess("Expense added successfully.");
    } catch (error) {
      console.error("Error creating expense:", error);
      showError("Failed to add expense. Please try again.");
      throw error;
    }
  };

  // Calculate category breakdown
  const categoryData = expenses.reduce(
    (acc, expense) => {
      const category = expense.category || "Uncategorized";
      if (!acc[category]) {
        acc[category] = { category, amount: 0, count: 0 };
      }
      acc[category].amount += Number(expense.amount);
      acc[category].count += 1;
      return acc;
    },
    {} as Record<string, { category: string; amount: number; count: number }>,
  );

  const categories = Object.values(categoryData).sort(
    (a, b) => b.amount - a.amount,
  );
  const total = categories.reduce((sum, cat) => sum + cat.amount, 0);
  const totalCount = categories.reduce((sum, cat) => sum + cat.count, 0);

  const pageStyle: React.CSSProperties = {
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    justifyContent: "space-between",
  };

  const titleStyle: React.CSSProperties = {
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
  };

  const filtersStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    background: COLORS.background.main,
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    marginTop: "24px",
    marginBottom: "32px",
  };

  const filtersRightStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-end",
    gap: "16px",
  };

  const loadingStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  };

  return (
    <div style={pageStyle} className="history-page">
      <div style={headerStyle} className="history-header">
        <h1 style={titleStyle} className="history-title">
          Expense History
        </h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          Add Expense
        </Button>
      </div>

      <div style={filtersStyle} className="history-filters">
        <PeriodNavigator
          currentMonth={selectedMonth}
          currentYear={selectedYear}
          onChange={handlePeriodChange}
        />
        <div style={filtersRightStyle} className="history-filters-right">
          <MonthNavigation
            currentMonth={selectedMonth}
            currentYear={selectedYear}
            onMonthChange={handleMonthChange}
          />
          <YearNavigation
            currentYear={selectedYear}
            onYearChange={handleYearChange}
            years={availableYears}
          />
          {!isCurrentMonthSelected && (
            <Button variant="secondary" onClick={handleJumpToCurrentMonth}>
              This Month
            </Button>
          )}
        </div>
      </div>

      <div>
        {loading ? (
          <div style={loadingStyle}>Loading...</div>
        ) : (
          <>
            <CategoryBreakdown
              categories={categories}
              total={total}
              totalCount={totalCount}
            />
            <div style={{ marginTop: "32px" }}>
              <CalendarExpenseTable
                expenses={expenses}
                onExpenseUpdated={fetchExpenses}
              />
            </div>
          </>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default HistoryPage;
