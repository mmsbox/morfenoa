class Api::QuizzesController < ApplicationController
  def show
    quiz = Quiz.find(params.expect(:id))
    render json: { id: quiz.id, title: quiz.title }
  end
end
