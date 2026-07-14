class Category < ApplicationRecord
  has_many :expenses, dependent: :destroy

  before_validation do
    self.name = name.to_s.strip
    self.icon = "📦" if icon.blank?
  end

  validates :name, presence: true, length: { maximum: 100 }, uniqueness: { case_sensitive: false }
  validates :icon, length: { maximum: 10 }
end
