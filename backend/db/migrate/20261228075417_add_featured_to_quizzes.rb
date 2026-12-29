class AddFeaturedToQuizzes < ActiveRecord::Migration[8.1]
  def change
    add_column :quizzes, :featured, :boolean, default: false, null: false
  end
end
