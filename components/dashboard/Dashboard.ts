import { Task } from "@lit/task";
import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js"
import { LessonInfo } from "./types.ts";
import "./LessonList.ts"

@customElement("dash-board")
export class Dashboard extends LitElement {
    static styles = [
        css`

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
    ];

    private _task = new Task(this, {
        task: async () => {
            const response = await this.getLessonInfo()
            return response
        },
        args: () => []
    })


    render() {
        return html`
            <div class="mainContainer">
                ${this._task.render({
                    pending: () => html`<p>Wait, fool!</p>`,
                    complete: (lessonInfo) => this.dashBoardTemplate(lessonInfo)
                })}
            </div>
        `
    }

    private async getLessonInfo() {
        const response = await fetch("/lessons/getlessons")
        if (!response.ok) throw new Error("Something is wrong, bro! Come on!")
        const re = await response.json() as LessonInfo
        return re
    }

    private dashBoardTemplate(lessonInfo: LessonInfo) {
        console.log(lessonInfo)
        return html`
            <h1>Hello, ${lessonInfo.username}</h1>
            ${lessonInfo.userType === "teacher" ? html`<a href="/lessons/createlesson" class="createLessonButton"> Create A Lesson </a>` : html`${nothing}`}
            <lesson-list .lessonStore=${lessonInfo.lessonStore}></lesson-list>
        `
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "dash-board": Dashboard;
    }
}
