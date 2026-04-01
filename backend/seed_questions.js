// MongoDB Seeding for Stage 10 Testing
// Run with: mongosh seed_questions.js

db = db.getSiblingDB('jee_main_db');

db.questions.deleteMany({ exam_id: 'JEE2025' });

db.questions.insertMany([
  {
    _id: "Q101",
    exam_id: "JEE2025",
    subject: "Physics",
    section: "Section A",
    question_type: "MCQ",
    difficulty: "Medium",
    marks_correct: 4.0,
    marks_wrong: -1.0,
    question_text: "A particle of mass m is moving with speed v. What is its kinetic energy?",
    options: [
      { label: "A", text: "mv" },
      { label: "B", text: "1/2 mv^2" },
      { label: "C", text: "mgh" },
      { label: "D", text: "ma" }
    ],
    correct_option_label: "B",
    is_active: true
  },
  {
    _id: "Q102",
    exam_id: "JEE2025",
    subject: "Chemistry",
    section: "Section A",
    question_type: "MCQ",
    difficulty: "Easy",
    marks_correct: 4.0,
    marks_wrong: -1.0,
    question_text: "What is the chemical symbol for Gold?",
    options: [
      { label: "A", text: "Ag" },
      { label: "B", text: "Au" },
      { label: "C", text: "Fe" },
      { label: "D", text: "Pb" }
    ],
    correct_option_label: "B",
    is_active: true
  },
  {
    _id: "Q103",
    exam_id: "JEE2025",
    subject: "Maths",
    section: "Section B",
    question_type: "Numerical",
    difficulty: "Hard",
    marks_correct: 4.0,
    marks_wrong: 0.0,
    question_text: "Evaluate the derivative of x^2 at x = 5.",
    correct_numerical: 10.0,
    is_active: true
  }
]);

print("Seeded 3 questions for JEE2025");
