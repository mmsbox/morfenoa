class Admin < ApplicationRecord
  has_many :quizzes, dependent: :restrict_with_error

  validates :email, :password_digest, presence: true
  validates :email, uniqueness: true
end
