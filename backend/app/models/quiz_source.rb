class QuizSource < ApplicationRecord
  belongs_to :quiz
  belongs_to :source

    validates :source_id, uniqueness: { scope: :quiz_id }
end
