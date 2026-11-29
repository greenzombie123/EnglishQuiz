import { v7 as createId } from "uuid";
import { User } from "../users/Users.model.js";
// Add new teacher to the database
export const handleAddNewTeacher = async (username, password) => {
    const id = createId();
    await User.registerUser(username, password, id, "teacher");
};
// Add new student to the database
export const handleAddNewStudent = async (username, password) => {
    const id = createId();
    await User.registerUser(username, password, id, "student");
};
// Check if the user has already registered or not
export const handleDoesUserExist = async (username, role) => {
    if (role === "teacher")
        return await User.doesUserExist(username, "teacher");
    return await User.doesUserExist(username, "student");
};
//# sourceMappingURL=auth.service.js.map