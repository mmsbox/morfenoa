class User < ApplicationRecord
  has_secure_password
  normalizes :email, with: ->(value) { value.strip.downcase }
  validates :nickname, :email, presence: true
  validates :email, uniqueness: true
  validates :password, length: { minimum: 8 }, allow_nil: true
end
