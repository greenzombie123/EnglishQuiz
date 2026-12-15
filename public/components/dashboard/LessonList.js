var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import "./LessonBar.js";
import { ifDefined } from "lit/directives/if-defined.js";
let LessonList = class LessonList extends LitElement {
    static { this.styles = [
        css `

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
    ]; }
    listTemplate(lessonData, style) {
        return html `
            <ul class=${ifDefined(style)}>
                ${lessonData.map(lesson => html `<lesson-bar .lesson=${lesson}></lesson-bar>`)}
            </ul>
        `;
    }
    render() {
        const groupedLists = [];
        for (const group in this.lessonStore) {
            if (group === "nogroup") {
                groupedLists.push(this.listTemplate(this.lessonStore[group]));
            }
            else {
                groupedLists.push(html `<p @click=${this.onGroupNameClicked} >${group}</p>`);
                groupedLists.push(this.listTemplate(this.lessonStore[group], "hide"));
            }
        }
        return html `${groupedLists}`;
    }
    onGroupNameClicked(event) {
        const groupname = event.target;
        const list = groupname.nextElementSibling;
        if (list) {
            if (list.classList.contains("hide"))
                list.classList.remove("hide");
            else
                list.classList.add("hide");
        }
    }
};
__decorate([
    property({ type: Object })
], LessonList.prototype, "lessonStore", void 0);
LessonList = __decorate([
    customElement("lesson-list")
], LessonList);
export { LessonList };
//# sourceMappingURL=LessonList.js.map