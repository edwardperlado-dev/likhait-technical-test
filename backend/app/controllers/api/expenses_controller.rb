class Api::ExpensesController < ApplicationController
  def index
    expenses = Expense.includes(:category).order(created_at: :desc)

    if params[:year].present? && params[:month].present?
      year = params[:year].to_i
      month = params[:month].to_i

      start_date = Date.new(year, month, 1)
      end_date = start_date.end_of_month

      expenses = expenses.where(created_at: start_date.beginning_of_day..end_date.end_of_day)
    end

    if params[:page].present?
      page = [ params[:page].to_i, 1 ].max
      per_page = params[:per_page].present? ? params[:per_page].to_i.clamp(1, 100) : 25

      total_count = expenses.count
      expenses = expenses.offset((page - 1) * per_page).limit(per_page)

      response.set_header("X-Total-Count", total_count.to_s)
      response.set_header("X-Total-Pages", (total_count.to_f / per_page).ceil.to_s)
      response.set_header("X-Page", page.to_s)
    end

    render json: expenses.map { |expense| format_expense(expense) }
  end

  def create
    expense = Expense.new(expense_params)

    if expense.save
      render json: format_expense(expense), status: :created
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    expense = Expense.find(params[:id])

    if expense.update(expense_params)
      render json: format_expense(expense)
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    expense = Expense.find(params[:id])
    expense.destroy
    head :no_content
  end

  private

  def expense_params
    params.require(:expense).permit(:description, :amount, :category_id, :date)
  end

  def format_expense(expense)
    {
      id: expense.id,
      description: expense.description,
      amount: expense.amount.to_f,
      category: expense.category.name,
      date: expense.date.to_s,
      created_at: expense.created_at,
      updated_at: expense.updated_at
    }
  end
end
