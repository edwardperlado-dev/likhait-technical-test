class AddIconToCategories < ActiveRecord::Migration[7.2]
  def up
    # Default is intentionally an empty string, not an emoji: MySQL mangles
    # multi-byte literals passed through a column DEFAULT clause when Rails
    # reads the default back via schema introspection for new records. The
    # emoji fallback is applied at the application layer instead, in
    # Category's before_validation callback.
    add_column :categories, :icon, :string, limit: 10, null: false, default: ""

    icons = {
      "Food" => "🍔",
      "Transportation" => "🚗",
      "Entertainment" => "🎬",
      "Shopping" => "🛍️",
      "Bills" => "📄",
      "Healthcare" => "🏥",
      "Education" => "📚",
      "Travel" => "✈️"
    }

    icons.each do |name, icon|
      Category.where(name: name).update_all(icon: icon)
    end
  end

  def down
    remove_column :categories, :icon
  end
end
