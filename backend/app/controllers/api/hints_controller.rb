class Api::HintsController < ApplicationController
  def show
    quiz = Quiz.find(params.expect(:quiz_id))
    hint = quiz.hints.find_by!(step: params.expect(:step))
    render json: { step: hint.step, content: hint.content }
  end
end
