import { pool } from "../../config/database.config.js";
export class TeacherStudent {
    static { this.registerPair = async (teacherUsername, studentUserName) => {
        await pool.query("INSERT INTO teachers_students (teacherUserName, studentUserName) VALUES($1, $2)", [teacherUsername, studentUserName]);
    }; }
}
//# sourceMappingURL=findTeacher.model.js.map