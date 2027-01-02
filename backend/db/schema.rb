# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2027_01_02_045038) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "admins", force: :cascade do |t|
    t.string "email", null: false
    t.string "password_digest", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_admins_on_email", unique: true
  end

  create_table "hints", force: :cascade do |t|
    t.bigint "quiz_id", null: false
    t.text "content", null: false
    t.integer "step", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["quiz_id", "step"], name: "index_hints_on_quiz_id_and_step", unique: true
    t.index ["quiz_id"], name: "index_hints_on_quiz_id"
  end

  create_table "quiz_sources", force: :cascade do |t|
    t.bigint "quiz_id", null: false
    t.bigint "source_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["quiz_id", "source_id"], name: "index_quiz_sources_on_quiz_id_and_source_id", unique: true
    t.index ["quiz_id"], name: "index_quiz_sources_on_quiz_id"
    t.index ["source_id"], name: "index_quiz_sources_on_source_id"
  end

  create_table "quiz_subjects", force: :cascade do |t|
    t.bigint "quiz_id", null: false
    t.bigint "subject_id", null: false
    t.integer "position", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["quiz_id", "position"], name: "index_quiz_subjects_on_quiz_id_and_position", unique: true
    t.index ["quiz_id", "subject_id"], name: "index_quiz_subjects_on_quiz_id_and_subject_id", unique: true
    t.index ["quiz_id"], name: "index_quiz_subjects_on_quiz_id"
    t.index ["subject_id"], name: "index_quiz_subjects_on_subject_id"
  end

  create_table "quizzes", force: :cascade do |t|
    t.bigint "admin_id", null: false
    t.string "title", null: false
    t.text "explanation", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.boolean "featured", default: false, null: false
    t.string "headline", null: false
    t.index ["admin_id"], name: "index_quizzes_on_admin_id"
  end

  create_table "sources", force: :cascade do |t|
    t.string "title", null: false
    t.string "url"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "subjects", force: :cascade do |t|
    t.string "name", null: false
    t.string "image_url"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "users", force: :cascade do |t|
    t.string "nickname", null: false
    t.string "email", null: false
    t.string "password_digest", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "hints", "quizzes"
  add_foreign_key "quiz_sources", "quizzes"
  add_foreign_key "quiz_sources", "sources"
  add_foreign_key "quiz_subjects", "quizzes"
  add_foreign_key "quiz_subjects", "subjects"
  add_foreign_key "quizzes", "admins"
end
