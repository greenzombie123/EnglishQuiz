import { Router } from "express";
import { addStudentToTeacher, searchTeacher, getFindTeacherPage } from "./findTeacher.controller.js";
import { checkfindTeacherForm, validate } from "../../middleware/validate.js";
// Endpoint "/findTeacher"
const findTeacherRouter = Router();
findTeacherRouter.post("/finished", addStudentToTeacher);
findTeacherRouter.get("/", getFindTeacherPage);
findTeacherRouter.post("/", checkfindTeacherForm(), validate, searchTeacher);
export default findTeacherRouter;
//# sourceMappingURL=findTeacher.route.js.map