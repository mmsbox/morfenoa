class Api::SessionCheckController < ApplicationController
  def show
    render json: { check: session[:check] }
  end

  def create
    session[:check] = "OK"
    render json: { message: "返ってきた〜" }
  end
end
