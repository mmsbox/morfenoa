class Api::QuizzesController < ApplicationController
  def show
    quiz = Quiz.find(params.expect(:id))
    render json: {
      id: quiz.id,
      title: quiz.title,
      subjects: quiz.subjects.map { |s| { name: s.name, image_url: s.image_url } }
    }
  end
end
