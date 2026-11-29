import { body, validationResult } from "express-validator";
// Call this when user is trying to register. Checks if all fields are filled or not and sanitize the values
export const checkSignUpForm = () => body(["username", "password"]).notEmpty().escape();
export const checkfindTeacherForm = () => body("teacher").notEmpty().escape();
// Called after checkSignUpForm to verify results
export const validate = (req, res, next) => {
    // Get validation results
    const result = validationResult(req);
    // Check if there are no validation errors
    if (result.isEmpty())
        next();
    else
        res.send({ errors: result.array() });
};
//# sourceMappingURL=validate.js.map