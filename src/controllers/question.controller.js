import prisma from "../utils/prisma.js";

export const createQuestion = async (req, res) => {
  try {
    if (req.user.role !== "INSTRUCTOR") {
      return res.status(403).json({ message: "Only instructors can create questions" });
    }

    const { lessonId, text, options, correct } = req.body;

    const question = await prisma.question.create({
      data: {
        lessonId: Number(lessonId),
        text,
        options,
        correct
      }
    });

    res.status(201).json(question);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create question" });
  }
};