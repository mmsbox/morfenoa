Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    get "health", to: "health#show"
    resources :quizzes, only: [ :show ] do
      get :featured, on: :collection

      get :random, on: :collection

      resources :hints, only: [ :show ], param: :step

      get :answer, on: :member
    end
    resources :users, only: [ :create ]
  end
end
