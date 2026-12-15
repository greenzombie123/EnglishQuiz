import { Task } from "@lit/task";
import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js"
import { LessonInfo } from "./types.ts";
import "./LessonList.ts";
import "./DeleteLessonDialog.ts"
import "./SideBar.ts"
import { ClassInfo } from "../types.ts";

@customElement("dash-board")
export class Dashboard extends LitElement {
    static styles = [
        css`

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
    ];
    
    @state()
    private currentClass: number | null = null;

    private _task = new Task(this, {
        task: async ([currentClass]) => {

            if(currentClass) await this.changeClass(currentClass)

            const lessonInfo = await this.getLessonInfo()

            const classInfo = await this.getClassInfo()

            return { lessonInfo, classInfo }
        },
        args: () => [this.currentClass]
    })


    render() {
        return html`
                ${this._task.render({
            pending: () => html`<p>Wait, fool!</p>`,
            complete: (info) => html`
                        <side-bar .classData=${info.classInfo} @stateChanged=${this.stateChangedHandler}></side-bar>
                        <div class="mainContainer">
                            ${this.dashBoardTemplate(info.lessonInfo)}
                        </div>
                    `
        })}
                `
    }

    private async getLessonInfo() {
        const response = await fetch(`/lessons/getlessons`)
        if (!response.ok) throw new Error("Something is wrong, bro! Come on!")
        const re = await response.json() as LessonInfo
        return re
    }

    private async getClassInfo() {
        const response = await fetch("/class/get")
        if (!response.ok) throw new Error("Something is wrong, bro! Come on!")
        const classInfo = await response.json() as ClassInfo[]
        return classInfo
    }

    private async changeClass(classId:number){
        const response = await fetch(`/class/change/${classId}`, {method:"POST"})
        if (!response.ok) throw new Error("Something is wrong, bro! Come on!")
    }

    private dashBoardTemplate(lessonInfo: LessonInfo) {
        return html`
            <h1>Hello, ${lessonInfo.username}</h1>
            ${lessonInfo.userType === "teacher" ? html`<a href="/lessons/createlesson" class="createLessonButton"> Create A Lesson </a>` : html`${nothing}`}
            <lesson-list .lessonStore=${lessonInfo.lessonStore}></lesson-list>
            <deletelesson-dialog></deletelesson-dialog>
        `
    }

    private stateChangedHandler(event: CustomEvent<{value:any, action:string}>) {
        const {action, value} = event.detail

        switch (action) {
            case "classChanged":
                this.classChangedHandler(value)
                break;
            default:
                break;
        }
    }

    private classChangedHandler(value:number){
        this.currentClass = value
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "dash-board": Dashboard;
    }
}
