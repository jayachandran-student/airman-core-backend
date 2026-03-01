import prisma from "../utils/prisma.js";

export const createCourse = async (req, res) => {
  try {
    // req.user comes from JWT middleware
    if (req.user.role !== "INSTRUCTOR") {
      return res.status(403).json({ message: "Only instructors can create courses" });
    }

    const { title, description } = req.body;

    const course = await prisma.course.create({
      data: {
        title,
        description,
        instructorId: req.user.id
      }
    });

    res.status(201).json(course);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create course" });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        skip,
        take: limit,
        include: {
          instructor: {
            select: {
              id: true,
              name: true,
              email: true
            }
          }
        },
        orderBy: {
          createdAt: "desc"
        }
      }),
      prisma.course.count()
    ]);

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: courses
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch courses" });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        instructor: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch course" });
  }
};

export const enrollCourse = async (req, res) => {
  try {
    // Only Students allowed
    if (req.user.role !== "STUDENT") {
      return res.status(403).json({
        message: "Only students can enroll"
      });
    }

    const courseId = parseInt(req.params.id);

    const enrollment = await prisma.enrollment.create({
      data: {
        studentId: req.user.id,
        courseId
      }
    });
    res.status(201).json(enrollment);
  } catch (err) {
    // Duplicate enrollment case
    if (err.code === "P2002") {
      return res.status(400).json({
        message: "Already enrolled"
      });
    }

    console.error(err);
    res.status(500).json({ error: "Enrollment failed" });
  }
};

export const getMyCourses = async (req, res) => {
  try {
    if (req.user.role !== "STUDENT") {
      return res.status(403).json({
        message: "Only students allowed"
      });
    }

    const courses = await prisma.enrollment.findMany({
      where: { studentId: req.user.id },   // ✅ FIXED
      include: {
        course: {
          include: {
            instructor: {
              select: { id: true, name: true, email: true }
            }
          }
        }
      }
    });

    res.json(courses);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch enrolled courses" });
  }
};

export const getCourseStudents = async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);

    // Only instructor allowed
    const course = await prisma.course.findUnique({
      where: { id: courseId }
    });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    if (req.user.role !== "INSTRUCTOR" || course.instructorId !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const students = await prisma.enrollment.findMany({
      where: { courseId },
      include: {
        student: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    res.json(students);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch students" });
  }
};

export const getCourseStructure = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await prisma.course.findUnique({
      where: { id: Number(id) },

      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },

        modules: {
          include: {
            lessons: true
          }
        }
      }
    });

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(course);

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch course structure" });
  }
};

