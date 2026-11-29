var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Task } from "@lit/task";
import { LitElement, html, css, nothing } from "lit";
import { customElement } from "lit/decorators.js";
import "./LessonList.js";
let Dashboard = class Dashboard extends LitElement {
    constructor() {
        super(...arguments);
        this._task = new Task(this, {
            task: async () => {
                const response = await this.getLessonInfo();
                return response;
            },
            args: () => []
        });
    }
    static { this.styles = [
        css `

        :host{
             flex: 1;
            .mainContainer {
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
            <div class="mainContainer">
                ${this._task.render({
            pending: () => html `<p>Wait, fool!</p>`,
            complete: (lessonInfo) => this.dashBoardTemplate(lessonInfo)
        })}
            </div>
        `;
    }
    async getLessonInfo() {
        const response = await fetch("/lessons/getlessons");
        if (!response.ok)
            throw new Error("Something is wrong, bro! Come on!");
        const re = await response.json();
        return re;
    }
    dashBoardTemplate(lessonInfo) {
        console.log(lessonInfo);
        return html `
            <h1>Hello, ${lessonInfo.username}</h1>
            ${lessonInfo.userType === "teacher" ? html `<a href="/lessons/createlesson" class="createLessonButton"> Create A Lesson </a>` : html `${nothing}`}
            <lesson-list .lessonStore=${lessonInfo.lessonStore}></lesson-list>
        `;
    }
};
Dashboard = __decorate([
    customElement("dash-board")
], Dashboard);
export { Dashboard };
//# sourceMappingURL=Dashboard.js.map