import { Router } from "express";
import { getLogInPage, logInUser, redirectToDashBoard, getSignUpCompletePage, getSignUpPage, handleAddUser, } from "./auth.controller.js";
import { checkSignUpForm, validate } from "../../middleware/validate.js";
// Endpoint "/login"
export const logInRouter = Router();
logInRouter.get("/", getLogInPage);
logInRouter.post("/", logInUser, redirectToDashBoard);
// Endpoint "/signup"
export const signupRouter = Router();
signupRouter.get("/", getSignUpPage);
signupRouter.get("/completed", getSignUpCompletePage);
signupRouter.post("/", checkSignUpForm(), validate, handleAddUser);
//# sourceMappingURL=auth.route.js.map