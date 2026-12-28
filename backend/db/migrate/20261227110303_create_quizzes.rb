class CreateQuizzes < ActiveRecord::Migration[8.1]
  def change
    create_table :quizzes do |t|
      t.references :admin, null: false, foreign_key: true
      t.string :title, null: false
      t.text :explanation, null: false

      t.timestamps
    end
  end
end
