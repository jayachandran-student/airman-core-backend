import prisma from "../utils/prisma.js";

export const submitQuiz = async (req, res) => {
  try {
    if (req.user.role !== "STUDENT") {
      return res.status(403).json({ message: "Only students can attempt quiz" });
    }

    const lessonId = Number(req.params.id);
    const { answers } = req.body;

    const questions = await prisma.question.findMany({
      where: { lessonId }
    });

    let score = 0;
    let incorrect = [];

    questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        score++;
      } else {
        incorrect.push({
          question: q.text,
          correct: q.correct
        });
      }
    });

    await prisma.attempt.create({
      data: {
        studentId: req.user.id,
        lessonId,
        score
      }
    });

    res.json({
      score,
      total: questions.length,
      incorrect
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Quiz submission failed" });
  }
};