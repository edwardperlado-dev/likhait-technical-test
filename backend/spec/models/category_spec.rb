require 'rails_helper'

RSpec.describe Category, type: :model do
  it "is valid with a name" do
    category = Category.new(name: "Food")
    expect(category).to be_valid
  end

  it "is invalid without a name" do
    category = Category.new(name: "")
    expect(category).not_to be_valid
  end

  it "is invalid with a duplicate name" do
    Category.create!(name: "Food")
    category = Category.new(name: "Food")
    expect(category).not_to be_valid
  end

  it "is invalid with a duplicate name in a different case" do
    Category.create!(name: "Food")
    category = Category.new(name: "food")
    expect(category).not_to be_valid
  end

  it "strips whitespace from the name" do
    category = Category.create!(name: "  Groceries  ")
    expect(category.name).to eq("Groceries")
  end

  it "defaults the icon to a package emoji when none is given" do
    category = Category.create!(name: "Groceries")
    expect(category.icon).to eq("📦")
  end

  it "keeps a given icon" do
    category = Category.create!(name: "Groceries", icon: "🛒")
    expect(category.icon).to eq("🛒")
  end

  it "is invalid with an icon longer than 10 characters" do
    category = Category.new(name: "Groceries", icon: "x" * 11)
    expect(category).not_to be_valid
  end
end
