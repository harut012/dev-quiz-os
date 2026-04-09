export const initialQuizzes = [
  {
    id: 1,
    title: "Introduction to Biology",
    subject: "Science",
    description: "Learn about cells, DNA, and the basics of life.",
    questions: [
      {
        id: 1,
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Vacuole"],
        correctAnswer: 1,
        explanation: "Mitochondria generate most of the chemical energy needed to power the cell's biochemical reactions."
      },
      {
        id: 2,
        question: "Which molecule carries genetic information?",
        options: ["Protein", "Lipid", "DNA", "Carbohydrate"],
        correctAnswer: 2,
        explanation: "DNA (Deoxyribonucleic acid) is the molecule that carries genetic instructions for development and functioning."
      }
    ]
  },
  {
    id: 2,
    title: "World History: Ancient Civilizations",
    subject: "History",
    description: "A quiz covering the rise and fall of major ancient empires.",
    questions: [
      {
        id: 1,
        question: "Which river was central to the development of Ancient Egypt?",
        options: ["Amazon", "Mississippi", "Nile", "Yangtze"],
        correctAnswer: 2,
        explanation: "The Nile River provided water and fertile soil for the growth of Ancient Egyptian civilization."
      }
    ]
  }
];
