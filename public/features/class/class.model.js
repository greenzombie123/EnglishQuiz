import { pool } from "../../config/database.config.js";
export class Classes {
    static async create(teacherid, name) {
        const response = await pool.query(`INSERT INTO classes (teacherid, name) values($1, $2) RETURNING id`, [teacherid, name]);
        const id = response.rows[0]?.id;
        if (!id)
            throw new Error("Couldn't create class");
        return id;
    }
}
//# sourceMappingURL=class.model.js.map