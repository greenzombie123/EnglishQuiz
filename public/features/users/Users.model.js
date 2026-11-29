import { pool } from "../../config/database.config.js";
export class User {
    constructor(username, password, id, currentclass) {
        this.username = username;
        this.password = password;
        this.id = id;
        this.currentclass = currentclass;
    }
    static { this.decideRole = (role) => role === "student" ? "student" : "teacher"; }
    static async registerUser(username, password, id, role) {
        const table = this.decideRole(role);
        await pool.query(`INSERT INTO ${table}s (username, password, id) VALUES($1,$2,$3)`, [username, password, id]);
    }
    static async findByUserName(username, role, client) {
        let p = client ? client : pool;
        const table = this.decideRole(role);
        const userRow = await p.query(`SELECT * FROM ${table}s WHERE username = $1`, [username]);
        if (!userRow.rows[0])
            throw new Error(`Couldn't find user because ${userRow.rows[0]}`);
        return userRow.rows[0];
    }
    static { this.doesUserExist = async (userName, role) => {
        const table = this.decideRole(role);
        const { rows } = await pool.query(`SELECT * FROM ${table}s WHERE username = $1`, [userName]);
        return (rows[0] && (rows[0].username === userName));
    }; }
    static { this.changeCurrentClass = async (classId, teacherId) => {
        await pool.query(`UPDATE teachers SET currentclass = $1 WHERE id = $2`, [classId, teacherId]);
    }; }
}
//# sourceMappingURL=Users.model.js.map