import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js"
import { LessonData, LessonStore } from "../types.ts";
import "./LessonBar.ts";
import { ifDefined } from "lit/directives/if-defined.js";

@customElement("lesson-list")
export class LessonList extends LitElement {
    static styles = [
        css`

        :host{
            width:80%;

            ul {
                display: flex;
                flex-direction: column;
                gap: 10px;
                width: var(--width);
                padding:0;   
            }

            p {
                font-size: 1.4rem;
                text-decoration: underline;
                cursor: pointer;
                text-align: center;
                margin-top: 15px;

                &:hover {
                    color: red;
                }

                & + ul.hide{
                    display:none
                }
            }
        }

         @media screen and (max-width:500px){
            :host{
                color:blue;
            }
        }
       
    `
    ];

    @property({ type: Object })
    public lessonStore?: LessonStore

    private listTemplate(lessonData: LessonData[], style?: string) {
        return html`
            <ul class=${ifDefined(style)}>
                ${lessonData.map(lesson => html`<lesson-bar .lesson=${lesson}></lesson-bar>`)}
            </ul>
        `
    }

    render() {

        const groupedLists = []

        for (const group in this.lessonStore) {
            if (group === "nogroup") {
                groupedLists.push(this.listTemplate(this.lessonStore[group]))
            }
            else {
                groupedLists.push(html`<p @click=${this.onGroupNameClicked} >${group}</p>`)
                groupedLists.push(this.listTemplate(this.lessonStore[group], "hide"))
            }
        }

        return html`${groupedLists}`
    }

    private onGroupNameClicked(event: Event) {
        const groupname = event.target as HTMLParagraphElement
        const list = groupname.nextElementSibling

        if (list) {
            if (list.classList.contains("hide")) list.classList.remove("hide")
            else list.classList.add("hide")
        }
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "lesson-list": LessonList;
    }
}
