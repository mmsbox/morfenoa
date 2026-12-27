class QuizSource < ApplicationRecord
  belongs_to :quiz
  belongs_to :source
end
