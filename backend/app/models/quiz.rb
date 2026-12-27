class Quiz < ApplicationRecord
  belongs_to :admin
  has_many :hints, dependent: :destroy
end
