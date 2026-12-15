import type { Request, Response, NextFunction } from "express";
import { IntroSlide, Lesson, QuestionSlide } from "./lessons.model.ts";
import { createLessonStore, postLessonService } from "./lessons.service.ts";
import type {
  LessonIdParams,
} from "../../shared.types.ts";
import { Recording } from "../audio/audio.model.ts";

export const getLesson = async (
  req: Request<LessonIdParams>,
  res: Response,
  next: NextFunction,
) => {

  try {
    const { lessonId } = req.params;

    const lesson = await Lesson.getLessonById(Number(lessonId))

    if (!lesson) throw Error("Lesson doesn't exist")

    res.send(lesson);

  } catch (error) {
    res.send(error)
  }
};


export const getLessonPage = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  const { lessonId } = req.params as { lessonId: string };
  res.locals.lessonId = parseInt(lessonId);
  res.render("lesson");
};

export const getDashBoard = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.render("dashboard");
};

export const getLessonInfo = async (
  req: Request,
  res: Response,
  next: NextFunction) => {

  if (!req.user) return res.redirect("/");

  console.log("Getting lesson info")

  const { username, userType } = req.user;
  const lessonData = await Lesson.getAllLessonDataByUserName(username, userType) //getLessons(userType, username);
  const lessonStore = createLessonStore(lessonData);

  res.send({userType, username, lessonStore})
}

//TODO Change to where the user is sent to dashboard right after the request is successful.
export const deleteLesson = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { lessonId } = req.params as { lessonId: string };
  const id: number = Number(lessonId)

  await Lesson.delete(lessonId)

  res.send("The lesson was deleted.");
};

export const postLesson = async (
  req: Request<{}, {}, { name: string, groupname: string, id: number | undefined, question: QuestionSlide[], intro: IntroSlide[], deleteSlideIds: { id: string, slideType: string }[] }>,
  res: Response,
  next: NextFunction
) => {
  if (!req.user || req.user.userType === "student") return res.redirect("/");

  const { question, intro, name, groupname, id: lessonId, deleteSlideIds } = req.body;

  const postLessonResult = await postLessonService({ name, groupname, lessonId, questionSlides: question, introSlides: intro, teacherName: req.user.username, deleteSlideIds })

  if (postLessonResult.isError) {
    throw postLessonResult.message
  }

  res.end()
}

export const getGroupNames = async (
  req: Request<{ lessonId: string }>,
  res: Response,
  next: NextFunction,
) => {

  if (!req.user) res.render("/")

  const { username } = req.user!

  const groupnames = await Lesson.getAllGroupNamesByTeacher(username)

  res.send(groupnames)
}

export const getCreateLessonPage = (
  req: Request<{ lessonId: number }>,
  res: Response,
  next: NextFunction,
) => {
  if (!req.user) return res.redirect("/");

  const { lessonId } = req.params;

  res.locals.lessonId = lessonId || "";

  res.render("createLesson");
};
