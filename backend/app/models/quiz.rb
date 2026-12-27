class Quiz < ApplicationRecord
  belongs_to :admin
  has_many :hints, dependent: :destroy

  has_many :quiz_subjects, dependent: :destroy
  has_many :subjects, through: :quiz_subjects
  has_many :quiz_sources, dependent: :destroy
  has_many :sources, through: :quiz_sources
end
