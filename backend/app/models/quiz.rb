class Quiz < ApplicationRecord
  belongs_to :admin
  has_many :hints, -> { order(:step) }, dependent: :destroy, inverse_of: :quiz

  has_many :quiz_subjects, -> { order(:position) }, dependent: :destroy, inverse_of: :quiz
  has_many :subjects, through: :quiz_subjects
  has_many :quiz_sources, dependent: :destroy
  has_many :sources, through: :quiz_sources

  validates :title, :explanation, :headline, presence: true
end
