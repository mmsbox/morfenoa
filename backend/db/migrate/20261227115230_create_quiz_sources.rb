class CreateQuizSources < ActiveRecord::Migration[8.1]
  def change
    create_table :quiz_sources do |t|
      t.references :quiz, null: false, foreign_key: true
      t.references :source, null: false, foreign_key: true

      t.timestamps
    end
        add_index :quiz_sources, [ :quiz_id, :source_id ], unique: true
  end
end
