class Api::QuizzesController < ApplicationController
  def show
    quiz = Quiz.find(params.expect(:id))
    render json: quiz_json(quiz)
  end

  def featured
    quiz = Quiz.find_by!(featured: true)
    render json: quiz_json(quiz)
  end

  def random
    quiz = Quiz.order("RANDOM()").first!
    render json: quiz_json(quiz)
  end

  private

  def quiz_json(quiz)
    {
      id: quiz.id,
      title: quiz.title,
      subjects: quiz.subjects.map { |s| { name: s.name, image_url: s.image_url } }
    }
  end
end
