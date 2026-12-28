class Source < ApplicationRecord
  has_many :quiz_sources, dependent: :restrict_with_error
  has_many :quizzes, through: :quiz_sources

  validates :title, presence: true
end
