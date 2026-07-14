require 'rails_helper'

RSpec.describe Expense, type: :model do
  let(:category) { Category.create!(name: "Food") }

  it "is invalid when date is in the future" do
    expense = Expense.new(description: "Lunch", amount: 10.0, category: category, date: Date.tomorrow)
    expect(expense).not_to be_valid
    expect(expense.errors[:date]).to include("cannot be in the future")
  end

  it "is valid when date is today" do
    expense = Expense.new(description: "Lunch", amount: 10.0, category: category, date: Date.current)
    expect(expense).to be_valid
  end

  it "is valid when date is in the past" do
    expense = Expense.new(description: "Lunch", amount: 10.0, category: category, date: Date.yesterday)
    expect(expense).to be_valid
  end

  it "is invalid when date is before the minimum date" do
    expense = Expense.new(description: "Lunch", amount: 10.0, category: category, date: Date.new(1899, 12, 31))
    expect(expense).not_to be_valid
    expect(expense.errors[:date]).to include("cannot be before 1900")
  end

  it "is valid when date is the minimum date" do
    expense = Expense.new(description: "Lunch", amount: 10.0, category: category, date: Date.new(1900, 1, 1))
    expect(expense).to be_valid
  end

  it "is invalid when amount is not greater than zero" do
    expense = Expense.new(description: "Lunch", amount: 0, category: category, date: Date.current)
    expect(expense).not_to be_valid
    expect(expense.errors[:amount]).to include("must be greater than 0")
  end

  it "is invalid when description is blank" do
    expense = Expense.new(description: "", amount: 10.0, category: category, date: Date.current)
    expect(expense).not_to be_valid
    expect(expense.errors[:description]).to include("can't be blank")
  end
end
