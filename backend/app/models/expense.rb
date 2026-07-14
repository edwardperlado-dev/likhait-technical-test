class Expense < ApplicationRecord
  MIN_DATE = Date.new(1900, 1, 1)

  belongs_to :category

  validates :amount, numericality: { greater_than: 0 }
  validates :description, presence: true
  validate :date_must_be_within_valid_range

  private

  def date_must_be_within_valid_range
    return if date.blank?

    if date > Date.current
      errors.add(:date, "cannot be in the future")
    elsif date < MIN_DATE
      errors.add(:date, "cannot be before #{MIN_DATE.year}")
    end
  end
end
