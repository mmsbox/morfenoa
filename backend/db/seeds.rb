admin = Admin.find_or_create_by!(email: "admin@example.com") do |test|
  test.password_digest = "unusable"
end

quizzes = YAML.load_file(Rails.root.join("db/seeds/quizzes.yml"))

quizzes.each do |data|
  quiz = admin.quizzes.find_or_initialize_by(title: data["title"])
  quiz.update!(explanation: data["explanation"], headline: data["headline"], featured: data["featured"] || false)

  data["subjects"].each.with_index(1) do |name, position|
    subject = Subject.find_or_create_by!(name: name)
    quiz.quiz_subjects.find_or_create_by!(subject: subject, position: position)
  end

  data["hints"].each.with_index(1) do |text, number|
    hint = quiz.hints.find_or_initialize_by(step: number)
    hint.update!(content: text)
  end

  data["sources"].each do |item|
    source = Source.find_or_initialize_by(title: item["title"])
    source.update!(url: item["url"])
    quiz.quiz_sources.find_or_create_by!(source: source)
  end
end
