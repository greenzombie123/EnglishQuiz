var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Task } from "@lit/task";
import { LitElement, html, css, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import "./LessonList.js";
import "./DeleteLessonDialog.js";
import "./SideBar.js";
let Dashboard = class Dashboard extends LitElement {
    constructor() {
        super(...arguments);
        this.currentClass = null;
        this._task = new Task(this, {
            task: async ([currentClass]) => {
                if (currentClass)
                    await this.changeClass(currentClass);
                const lessonInfo = await this.getLessonInfo();
                const classInfo = await this.getClassInfo();
                return { lessonInfo, classInfo };
            },
            args: () => [this.currentClass]
        });
    }
    static { this.styles = [
        css `

        :host{
             flex: 1;
             display:flex;
             flex-direction:row;
             
             side-bar{
                width:200px;
             }

            .mainContainer {
                flex:1;
                display: flex;
                flex-direction: column;
                align-items: center;
                overflow-y: auto;
                gap: 20px;

                h1 {
                    font-size: 1.5rem;
                    text-align: center;
                }

                a.createLessonButton {
                    border: 1px black solid;
                    border-radius: 5px;
                    text-decoration: none;
                    background-color: yellow;
                    color: black;
                    font-size: 1.3rem;
                    padding: 6px;
                    box-shadow: 3px 3px 1px black;
                }
            }
        }  
        `
    ]; }
    render() {
        return html `
                ${this._task.render({
            pending: () => html `<p>Wait, fool!</p>`,
            complete: (info) => html `
                        <side-bar .classData=${info.classInfo} @stateChanged=${this.stateChangedHandler}></side-bar>
                        <div class="mainContainer">
                            ${this.dashBoardTemplate(info.lessonInfo)}
                        </div>
                    `
        })}
                `;
    }
    async getLessonInfo() {
        const response = await fetch(`/lessons/getlessons`);
        if (!response.ok)
            throw new Error("Something is wrong, bro! Come on!");
        const re = await response.json();
        return re;
    }
    async getClassInfo() {
        const response = await fetch("/class/get");
        if (!response.ok)
            throw new Error("Something is wrong, bro! Come on!");
        const classInfo = await response.json();
        return classInfo;
    }
    async changeClass(classId) {
        const response = await fetch(`/class/change/${classId}`, { method: "POST" });
        if (!response.ok)
            throw new Error("Something is wrong, bro! Come on!");
    }
    dashBoardTemplate(lessonInfo) {
        return html `
            <h1>Hello, ${lessonInfo.username}</h1>
            ${lessonInfo.userType === "teacher" ? html `<a href="/lessons/createlesson" class="createLessonButton"> Create A Lesson </a>` : html `${nothing}`}
            <lesson-list .lessonStore=${lessonInfo.lessonStore}></lesson-list>
            <deletelesson-dialog></deletelesson-dialog>
        `;
    }
    stateChangedHandler(event) {
        const { action, value } = event.detail;
        switch (action) {
            case "classChanged":
                this.classChangedHandler(value);
                break;
            default:
                break;
        }
    }
    classChangedHandler(value) {
        this.currentClass = value;
    }
};
__decorate([
    state()
], Dashboard.prototype, "currentClass", void 0);
Dashboard = __decorate([
    customElement("dash-board")
], Dashboard);
export { Dashboard };
//# sourceMappingURL=Dashboard.js.map