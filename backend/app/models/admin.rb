class Admin < ApplicationRecord
  has_many :quizzes, dependent: :restrict_with_error
end
