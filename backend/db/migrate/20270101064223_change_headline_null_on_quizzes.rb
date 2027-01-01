class ChangeHeadlineNullOnQuizzes < ActiveRecord::Migration[8.1]
  def change
    change_column_null :quizzes, :headline, false
  end
end
