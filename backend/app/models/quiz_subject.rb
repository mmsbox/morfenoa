class QuizSubject < ApplicationRecord
  belongs_to :quiz
  belongs_to :subject

  validates :position, presence: true
  validates :position, uniqueness: { scope: :quiz_id }
  validates :subject_id, uniqueness: { scope: :quiz_id }
end
