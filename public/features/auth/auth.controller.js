import passport from "passport";
import { handleAddNewStudent, handleAddNewTeacher, handleDoesUserExist } from "./auth.service.js";
// Logging In
export const getLogInPage = (req, res, next) => {
    res.render("auth/login");
};
export const logInUser = passport.authenticate("local", {
    failureRedirect: "/login",
    failureMessage: true,
});
export const redirectToDashBoard = (req, res, next) => {
    res.redirect('lessons');
};
// Sign Up
export const getSignUpCompletePage = (req, res, next) => {
    if (!req.user)
        return res.render("/");
    res.locals.username = req.user.username;
    res.render("auth/signupComplete");
};
export const getSignUpPage = (req, res) => {
    res.render("auth/signupPage");
};
// Authenticates user
export const handleAddUser = async (req, res, next) => {
    const { username, password, userType } = req.body;
    const result = await handleDoesUserExist(username, userType);
    if (result) {
        res.end("User exists, bro!");
        return;
    }
    if (userType === "teacher") {
        await handleAddNewTeacher(username, password);
        const user = { username, userType };
        req.logIn(user, (err) => {
            if (err)
                return next(err);
            return res.redirect("/class");
            // return res.redirect("/signup/completed");
        });
    }
    else {
        await handleAddNewStudent(username, password);
        const user = { username, userType };
        req.logIn(user, (err) => {
            if (err)
                return next(err);
            return res.redirect("/findTeacher");
        });
    }
};
//# sourceMappingURL=auth.controller.js.map