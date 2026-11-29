import { LessonStore } from "../types.ts"

export type LessonInfo = {
    userType:"student" | "teacher",
    username:string,
    lessonStore:LessonStore
}