import { StudentRepository } from "./auth.studentrepository.js";
import { TeacherRepository } from "./auth.teacherrepository.js";
const teacherRepo = new TeacherRepository();
const studentRepo = new StudentRepository();
export class Teacher {
    constructor(username, password, id) {
        this.username = username;
        this.password = password;
        this.id = id;
    }
    static { this.create = async (username, password, id) => {
        await teacherRepo.addTeacher(username, password, id);
    }; }
    static { this.findByUserName = async (username) => {
        return await teacherRepo.findByUserName(username);
    }; }
}
export class Student {
    constructor(username, password, id) {
        this.username = username;
        this.password = password;
        this.id = id;
    }
    static { this.findByUserName = async (username) => {
        return await studentRepo.findByUserName(username);
    }; }
    static { this.create = async (username, password, id) => {
        await studentRepo.addStudent(username, password, id);
    }; }
}
//# sourceMappingURL=auth.model.js.map