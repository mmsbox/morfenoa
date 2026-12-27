class CreateSources < ActiveRecord::Migration[8.1]
  def change
    create_table :sources do |t|
      t.string :title, null: false
      t.string :url

      t.timestamps
    end
  end
end
