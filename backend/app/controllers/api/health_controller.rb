class Api::HealthController < ApplicationController
  def show
    render json: { message: "見えました！！" }
  end
end
