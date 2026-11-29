import { pool } from "../../config/database.config.js";
export class StudentRepository {
    async addStudent(username, password, id) {
        await pool.query("INSERT INTO students (username, password, id) VALUES($1,$2,$3)", [username, password, id]);
    }
    async findByUserName(username) {
        const studentsRow = await pool.query("SELECT * FROM students WHERE username = $1", [username]);
        return studentsRow.rows[0];
    }
}
//# sourceMappingURL=auth.studentrepository.js.map