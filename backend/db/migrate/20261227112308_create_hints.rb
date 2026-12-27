class CreateHints < ActiveRecord::Migration[8.1]
  def change
    create_table :hints do |t|
      t.references :quiz, null: false, foreign_key: true
      t.text :content, null: false
      t.integer :step, null: false

      t.timestamps
    end
    add_index :hints, [ :quiz_id, :step ], unique: true
  end
end
