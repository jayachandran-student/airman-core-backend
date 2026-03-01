import prisma from "../utils/prisma.js";

export const createLesson = async (req, res) => {
  try {
    const { title, content, moduleId, type } = req.body;

    const lesson = await prisma.lesson.create({
      data: {
        title,
        content,
        moduleId: Number(moduleId),
        type   // ← IMPORTANT: no quotes, no stringify
      }
    });

    res.json(lesson);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create lesson" });
  }
};

// GET LESSONS BY MODULE
export const getLessonsByModule = async (req, res) => {
  try {
    const { moduleId } = req.params;

    const lessons = await prisma.lesson.findMany({
      where: { moduleId: Number(moduleId) }
    });

    res.json(lessons);

  } catch (err) {
    res.status(500).json({ error: "Failed to fetch lessons" });
  }
};

