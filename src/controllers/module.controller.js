import prisma from "../utils/prisma.js";

// CREATE MODULE (you already have)
export const createModule = async (req, res) => {
  try {
    const { title, courseId } = req.body;

    const module = await prisma.module.create({
      data: {
        title,
        courseId: Number(courseId)
      }
    });

    res.json(module);

  } catch (error) {
    res.status(500).json({ error: "Failed to create module" });
  }
};


// ✅ GET ALL MODULES
export const getModules = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const [modules, total] = await Promise.all([
      prisma.module.findMany({
        skip,
        take: limit,
        include: {
          course: true
        }
      }),
      prisma.module.count()
    ]);

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: modules
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch modules" });
  }
};