export { IntroSlide, QuestionSlide, Lesson, LessonSlide, LessonData } from "../features/lessons/lessons.model.ts"
export {ClassInfo} from "../features/class/class.types.ts"
export { DatabaseAction, LessonStore } from "../features/lessons/lessons.types.ts"
export { Recording } from "../features/audio/audio.model.ts"

export type SoundFile = File | undefined

export type MessageEvent = {
    message: string,
    returnURL?: string,
}

