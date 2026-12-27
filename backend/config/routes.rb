Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    get "health", to: "health#show"
    get "session_check", to: "session_check#show"
    post "session_check", to: "session_check#create"
  end
end
