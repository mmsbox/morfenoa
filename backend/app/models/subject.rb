class Subject < ApplicationRecord
  has_many :quiz_subjects, dependent: :restrict_with_error
  has_many :quizzes, through: :quiz_subjects

  validates :name, presence: true
end
