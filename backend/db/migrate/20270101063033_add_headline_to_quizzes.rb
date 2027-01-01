class AddHeadlineToQuizzes < ActiveRecord::Migration[8.1]
  def change
    add_column :quizzes, :headline, :string
  end
end
