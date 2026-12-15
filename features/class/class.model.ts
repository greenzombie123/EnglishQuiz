import { pool } from "../../config/database.config.ts";
import type { ClassInfo } from "./class.types.ts";

export class Classes {

    static async create(teacherid: string, name: string) {
        const response = await pool.query<{ id: number }>(`INSERT INTO classes (teacherid, name) values($1, $2) RETURNING id`, [teacherid, name])

        const id = response.rows[0]?.id

        if (!id) throw new Error("Couldn't create class")

        return id
    }

    static async get(username: string): Promise<ClassInfo[]> {
        const response = await pool.query<{ id: number, name: string, iscurrentclass: boolean }>(`
            SELECT classes.id, name, teachers.currentclass = classes.id as isCurrentClass FROM classes
            INNER JOIN teachers
            ON classes.teacherid = teachers.id
            WHERE teachers.username = $1;
        `, [username])

        return response.rows.map(row => {
            return { id: row.id, name: row.name, isCurrentClass: row.iscurrentclass }
        })
    }

    static async changeClass(username: string, classId: number) {
        await pool.query<{ username: string, currentclass: number }>(`
            UPDATE teachers 
            SET currentclass=$2
            WHERE username=$1
            `, [username, classId])
    }
}