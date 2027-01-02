class Api::UsersController < ApplicationController
  def create
    user = User.new(user_params)
    if user.save
      reset_session
      session[:user_id] = user.id
      render json: { id: user.id, nickname: user.nickname }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_content
    end
  end

  private

  def user_params
    params.expect(user: [ :nickname, :email, :password ])
  end
end
