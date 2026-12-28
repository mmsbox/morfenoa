class Hint < ApplicationRecord
  belongs_to :quiz

  validates :content, :step, presence: true
  validates :step, uniqueness: { scope: :quiz_id }
end
