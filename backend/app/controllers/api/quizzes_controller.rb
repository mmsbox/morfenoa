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
    quiz = Quiz.where.not(id: params[:exclude]).order("RANDOM()").first!
    render json: quiz_json(quiz)
  end

  def answer
    quiz = Quiz.find(params.expect(:id))
    render json: {
      explanation: quiz.explanation,
      headline: quiz.headline,
      sources: quiz.sources.map { |source| { title: source.title, url: source.url } }
    }
  end

  private

  def quiz_json(quiz)
    {
      id: quiz.id,
      title: quiz.title,
      subjects: quiz.quiz_subjects.includes(:subject).map { |qs|
        { name: qs.subject.name, position: qs.position }
      }
    }
  end
end
