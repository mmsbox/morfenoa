class CreateQuizSubjects < ActiveRecord::Migration[8.1]
  def change
    create_table :quiz_subjects do |t|
      t.references :quiz, null: false, foreign_key: true
      t.references :subject, null: false, foreign_key: true
      t.integer :position, null: false

      t.timestamps
    end
    add_index :quiz_subjects, [ :quiz_id, :position ], unique: true
    add_index :quiz_subjects, [ :quiz_id, :subject_id ], unique: true
  end
end
