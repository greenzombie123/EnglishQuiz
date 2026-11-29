import { pool } from "../../config/database.config.js";
export class TeacherRepository {
    async addTeacher(username, password, id) {
        await pool.query("INSERT INTO teachers (username, password, id) VALUES($1,$2,$3)", [username, password, id]);
    }
    async findByUserName(username) {
        const teacherRow = await pool.query("SELECT * FROM teachers WHERE username = $1", [username]);
        return teacherRow.rows[0];
    }
}
//# sourceMappingURL=auth.teacherrepository.js.map