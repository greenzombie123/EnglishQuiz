import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js"
import { LessonData } from "../types.ts";
import "./DeleteLessonButton.ts"

@customElement("lesson-bar")
export class LessonBar extends LitElement {
    static styles = [
        css`
                li {
                    border: 1px black solid;
                    border-radius: 2px;
                    padding: 7px 7px 7px 30px;
                    list-style: none;
                    display: flex;
                    align-items: center;

                    &:hover {
                        background-color: rgb(172, 244, 244);
                    }
                }

                a.lesson {
                    text-decoration: none;
                    color: black;
                    font-size: 1.5rem;
                    margin-right: auto;
                    flex: 1;
                }

                a.icon {

                    img {
                        width: 30px;
                        height: 30px;
                        margin-right: 20px;
                        cursor: pointer;

                        &:hover {
                            background-color: rgb(255, 149, 0);
                        }
                    }
                }
        `
    ];

    @property({ type: Object }) public lesson: LessonData = { name: "", id: 0, groupname: "" }

    render() {

        return html`
            <li>
                <a class="lesson" href="/lessons/${this.lesson.id}">${this.lesson.name}</a>
                <a class="icon" href="./createlesson/${this.lesson.id}"><img src="/edit.png" alt=""></a>
                <deletelesson-button href="/lessons/${this.lesson.id}" data-lessonname="${this.lesson.name}"></deletelesson-button>
            </li>
        `
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "lesson-bar": LessonBar;
    }
}
